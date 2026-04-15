import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { TripCreateValidator } from "../Validators";
import Trip from "../Models/Trip";
import Database from "@ioc:Adonis/Lucid/Database";
import { TripService } from "../Services/TripService";
import { format } from "date-fns";
import User from "App/Modules/Users/Models/User";
import { SettingsService } from "App/Modules/Settings/Services/SettingsService";

export default class TripController {
  private service: TripService;
  private settingsService: SettingsService;

  constructor() {
    this.service = new TripService();
    this.settingsService = new SettingsService();
  }

  public async index({}: HttpContextContract) {
    return Trip.query().orderBy("name", "asc");
  }

  public async tripsByUser({ params: { user_id, organization_id } }: HttpContextContract) {
    const trips = await Database.rawQuery(
      `
      SELECT *
      FROM trips
      WHERE user_id = :user_id
      AND organization_id = :organization_id
      ORDER BY status ASC
    `,
      { user_id, organization_id }
    );

    if (!trips.rows.length && trips.rows.length < 1) {
      return [];
    }

    const tripsParsed = trips.rows.map((trip) => ({
      ...trip,
      TripExpectedStartDate: format(trip.TripExpectedStartDate, "dd/MM/yy hh:mm"),
      TripExpectedEndDate: format(trip.TripExpectedEndDate, "dd/MM/yy hh:mm"),
    }));

    return tripsParsed;
  }

  public async uploadTripsByOrganization(ctx: HttpContextContract) {
    const tripsParsed = await this.service.parseTips(ctx);

    await Database.rawQuery(
      `DELETE FROM trips WHERE organization_id = :organization_id AND user_id = :user_id`,
      { organization_id: ctx.params.organization_id, user_id: ctx.auth.user?.id! }
    );

    await Trip.createMany(tripsParsed);

    return this.service.tripsByUser({
      user_id: ctx.auth.user?.id!,
      organization_id: ctx.params.organization_id,
    });
  }

  public async createRoutes({ auth, request, response }: HttpContextContract) {
    const { email, password, organization_id } = await request.validate(TripCreateValidator);

    // validar as credenciais do usuário na api, e salvar o token gerado
    const token = await this.service.getTokenApi({ email, password });

    if (token instanceof Error) {
      console.log("❌ Erro ao obter o token de acesso:", token.message);
      return response.status(400).send({ message: token.message });
    }

    // Verificar se há viagens pendentes
    const pendingTripsCount = await this.service.getPendingTripsCount({
      user_id: auth.user?.id!,
      organization_id,
    });

    if (pendingTripsCount === 0) {
      return response.status(200).send({
        message: "Não há viagens pendentes para processar.",
        totalPending: 0,
      });
    }

    // Iniciar processamento em background
    this.processTripsInBackground({
      user: auth.user!,
      organization_id,
      token,
    });

    // Retornar resposta imediata para o usuário
    return response.status(200).send({
      message:
        "Processamento das rotas iniciado com sucesso. Você será notificado quando o processamento for concluído.",
      totalPending: pendingTripsCount,
      status: "processing",
    });
  }

  public async teste({ response }: HttpContextContract) {

   await this.service.teste();
   return response.status(200).send({
    message: "Teste realizado com sucesso",
   });
  }

  /**
   * Processa as viagens em background de forma assíncrona
   */
  private async processTripsInBackground({
    user,
    organization_id,
    token,
  }: {
    user: User;
    organization_id: string;
    token: string;
  }) {
    const batchSize = await this.settingsService.getBatchSize();
    let totalProcessed = 0;
    let totalErrors = 0;
    let batchNumber = 0;

    console.log(`🚀 Iniciando processamento de viagens para usuário ${user.first_name} ${new Date().toISOString()}`);

    try {
      while (true) {
        batchNumber++;

        const tripsPayload = await this.service.getTripsPending({
          user_id: user.id,
          organization_id,
          limit: batchSize,
        });

        if (!tripsPayload.Trips || tripsPayload.Trips.length === 0) {
          break;
        }

        console.log(`🔄 Processando lote ${batchNumber} com ${tripsPayload.Trips.length} viagens`);

        const tripsImports = await this.service.createTrips(tripsPayload, token);

        if (tripsImports instanceof Error) {
          totalErrors++;
          console.error(`❌ Erro no lote ${batchNumber}: datetime: ${new Date().toISOString()} mensagem: ${tripsImports.message}`);
          const markResult = await this.service.markCurrentPendingBatchAsFailed(tripsImports.message);
          if (markResult instanceof Error) {
            console.error(`❌ Erro ao marcar lote ${batchNumber} como falha: ${markResult.message}`);
            await this.service.notifyUser({
              user,
              message: `Falha ao registrar o lote ${batchNumber} no banco após erro de integração: ${markResult.message}`,
              status: "error",
              totalProcessed,
              totalErrors,
            });
            return;
          }
          if (tripsPayload.Trips.length < batchSize) {
            break;
          }
          await new Promise((resolve) => setTimeout(resolve, 1000));
          continue;
        }

        const updateTripStatus = await this.service.updateTripStatus(tripsImports);
        if (updateTripStatus instanceof Error) {
          totalErrors++;
          console.error(
            `❌ Erro ao atualizar status do lote ${batchNumber}: ${updateTripStatus.message}`
          );
          await this.service.notifyUser({
            user,
            message: `Falha ao atualizar o status das viagens após o lote ${batchNumber}: ${updateTripStatus.message}`,
            status: "error",
            totalProcessed,
            totalErrors,
          });
          return;
        }

        totalProcessed += tripsPayload.Trips.length;

        console.log(`✅ Lote ${batchNumber} processado com sucesso`);

        // Último lote quando há menos viagens que o tamanho configurado
        if (tripsPayload.Trips.length < batchSize) {
          break;
        }

        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      console.log(
        `✅ Processamento concluído para usuário ${user.first_name}. Total: ${totalProcessed}, Lotes com erro: ${totalErrors}`
      );

      await this.service.notifyUser({
        user: user,
        message:
          totalErrors > 0
            ? `Processamento encerrado com falhas em ${totalErrors} lote(s). Viagens integradas com sucesso: ${totalProcessed}. Revise as viagens com status de falha nas notas.`
            : `Processamento das rotas concluído com sucesso! Total de viagens processadas: ${totalProcessed}`,
        status: totalErrors > 0 ? "error" : "success",
        totalProcessed,
        totalErrors,
      });
    } catch (error) {
      console.error(`💥 Erro inesperado no processamento para usuário ${user.first_name}:`, error);

      await this.service.notifyUser({
        user: user,
        message: "Ocorreu um erro inesperado durante o processamento das rotas.",
        status: "error",
        totalProcessed,
        totalErrors,
      });
    }
  }
}
