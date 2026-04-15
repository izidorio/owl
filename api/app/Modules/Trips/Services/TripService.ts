import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { normalizeCsvTextField, parse } from "App/Common/utils";
import { TripUploadValidator } from "../Validators";
import App from "App/Modules/Apps/Models/App";
import Trip from "../Models/Trip";
import Database from "@ioc:Adonis/Lucid/Database";
import { format } from "date-fns";
import axios, { AxiosError } from "axios";
import Env from "@ioc:Adonis/Core/Env";
import Logger from "@ioc:Adonis/Core/Logger";
import CodeArea from "App/Modules/CodeAreas/Models/CodeArea";
import Notification from "App/Modules/Users/Models/Notification";
import User from "App/Modules/Users/Models/User";

interface TripsByUser {
  user_id: string;
  organization_id: string;
}

interface GetApiTokenProps {
  email: string;
  password: string;
}

interface GetTripsPendingProps {
  user_id: string;
  organization_id: string;
  limit?: number;
  offset?: number;
}

interface NotifyUserProps {
  user: User;
  message: string;
  status: "success" | "error";
  totalProcessed: number;
  totalErrors: number;
}

type TokenRes = {
  AccessToken: string;
  ExpiresIn: number;
};

type TripInserted = {
  TripCode: string;
  TripAppIntegrationCode: string;
  TripVehicleIntegrationCode: any;
  OrderNumber: string;
  ServiceOrderNumber: any;
  ResultDescription: string;
};

export interface TripIntegrationErrorLog {
  requestPayload?: unknown;
  statusCode?: number;
  statusMessage?: string;
  responseUrl?: string;
  method?: string;
  url?: string;
  responseData?: unknown;
  server?: string;
  date?: string;
  connection?: string;
  authorization?: string;
}


// function formatPayloadLog(error: AxiosError): JSON {
//    const data = error.config?.data;
//    return JSON.parse(JSON.stringify(data, null, 2));
//  }

import {dataTrips} from "./data";
import Logs from "App/Modules/Logs/Models/Logs";

function formatAxiosErrorForLog(error: AxiosError): TripIntegrationErrorLog {
  const log: TripIntegrationErrorLog = {};
  const config = error.config;
  const response = error.response;

  if (config?.data !== undefined) {
    //log.requestPayload = config.data;
  }
  if (response) {
    log.statusCode = response.status;
    log.statusMessage = response.statusText;
    log.authorization = response.headers["authorization"];
    //log.responseData = response.data;
    const headers = response.headers as Record<string, string> | undefined;
    if (headers) {
      log.server = headers["server"];
      log.date = headers["date"];
      log.connection = headers["connection"];
    }
  }
  if (config) {
    log.responseUrl = config.url;
    log.method = config.method;
    log.url = config.url;
  }

  return log;

}

export class TripService {
  private apps: { cod_integration: string | null; vehicle_plate: string }[];
  private tripsPending: Trip[];

public async teste(): Promise<any> {
  try {
    const accessToken = await this.getTokenApi({ email: "teste12345@teste.com.br", password: "Teste@123" });

    if (accessToken instanceof Error) {
      return new Error("Não foi possível obter o token de acesso.");
    }
    // return;
    const url = `${Env.get("URL_SYSTEM_SAT")}/Trip/TRIp/Insert`;

    console.log({...dataTrips});

    const response = await axios.post(url, {...dataTrips}, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    console.log({status: response.status});
    if (response.status !== 200) {
      console.log({response});
      return new Error("Não foi possível importar as viagens.");
    }

    return { status: 200, message: "Viagens importadas com sucesso." };
  } catch (error) {
    if (error instanceof AxiosError) {
      const log = formatAxiosErrorForLog(error);
      console.log(JSON.stringify(log, null, 2));
      if (Env.get("NODE_ENV") === "development" && Env.get("DEBUG_PAYLOAD") === "true") {
        //const requestPayload = formatPayloadLog(error);
        //console.log(requestPayload)
      }
      Logger.error("Trip integration error", { tripIntegrationError: log });
      return new Error("Erro ao criar as viagens");
    }
    if (Env.get("NODE_ENV") === "development" && Env.get("DEBUG_PAYLOAD") === "true") console.log(error);
    return new Error("Não foi possível criar as viagens.");
  }
}
  public async getTokenApi({ email, password }: GetApiTokenProps): Promise<string | Error> {
    try {
      const url = `${Env.get("URL_SYSTEM_SAT")}/Login?Username=${email}&Password=${password}`;
      const { data, status } = await axios.post<TokenRes>(url);

      if (status == 200) {
        return data.AccessToken;
      }
      return new Error("Credenciais inválidas");
    } catch (error) {
      if (error instanceof AxiosError) {
        if (Env.get("NODE_ENV") === "development") console.log(error);
        return new Error("Credenciais inválidas");
      }
      if (Env.get("NODE_ENV") === "development") console.log(error);
      return new Error("Não foi possível obter o token de acesso para importar as viagens.");
    }
  }

  public async getTripsPending({
    user_id,
    organization_id,
    limit = 200,
  }: GetTripsPendingProps): Promise<any> {
    const tripsPending = await Trip.query()
      .where("user_id", user_id)
      .where("organization_id", organization_id)
      .where("status", "pending")
      .limit(limit)
      .offset(0);

    this.tripsPending = tripsPending;

    const tripsParsed = tripsPending.map((trip) => {
      const { id, organization_id, notes, status, user_id, created_at, updated_at, ...data } =
        trip.$attributes;
      return {
        ...data,
        
        TripEmployees: [],
      };
    });

    const tripsPayload = {
      OptimizeRoute: true,
      GenerateLatLng: true,
      FinalizePlanning: true,
      GMTOffset: 0,
      Trips: tripsParsed,
    };

    return tripsPayload;
  }

  public async createTrips(tripsPayload, AccessToken): Promise<any[] | Error> {
    //console.log(JSON.stringify(tripsPayload, null, 2));
    const url = `${Env.get("URL_SYSTEM_SAT")}/Trip/TRIp/Insert`;
    const payload = JSON.parse(JSON.stringify(tripsPayload, null, 2));
    const log = await Logs.create({
      urls: url,
      method: "POST",
      status: "processing",
      payload,
    });

    try {
      const { data: tripsImports, status } = await axios.post<TripInserted[]>(url, tripsPayload, {
        headers: { Authorization: `Bearer ${AccessToken}` },
      });

      await log.merge({
        status: status.toString() || "unknown",
        response: tripsImports ?? null,
      }).save();

      if (status !== 200) {
        return new Error("Não foi possível importar as viagens.");
      }

      return tripsImports;
    } catch (error) {
      if (error instanceof AxiosError) {
        const axiosErrorLog = formatAxiosErrorForLog(error);
        const errorResponse = {
          ...axiosErrorLog,
          statusCode: error.response?.status,
          message: error.message,
        };

        await log.merge({
          status: "error",
          response: errorResponse,
        }).save();

        console.log(JSON.stringify(axiosErrorLog, null, 2));
        if (Env.get("DEBUG_PAYLOAD") === "true") {
          //const requestPayload = formatPayloadLog(error);
          //console.log(requestPayload)
        }
        Logger.error("Trip integration error", { tripIntegrationError: axiosErrorLog });
        return new Error("Erro ao criar as viagens. Datetime: " + new Date().toISOString() + " StatusCode: " + error.response?.status + " Message: " + error.message);
      }
      await log.merge({
        status: "error",
        response: {
          message: error instanceof Error ? error.message : "Erro inesperado no envio de viagens",
        },
      }).save();
      if (Env.get("DEBUG_PAYLOAD") === "true") console.log(error);
      return new Error("Não foi possível criar as viagens. Datetime: " + new Date().toISOString());
    }
  }

  /**
   * Marca o lote atual (this.tripsPending) como falha na integração,
   * para que o próximo getTripsPending não repita o mesmo lote (offset 0).
   */
  public async markCurrentPendingBatchAsFailed(message: string): Promise<void | Error> {
    if (!this.tripsPending?.length) {
      return;
    }

    const ids = this.tripsPending.map((t) => t.id);
    const safeNotes = message.length > 4000 ? message.slice(0, 3997) + "..." : message;

    try {
      await Trip.query().whereIn("id", ids).update({
        status: "failure",
        notes: safeNotes,
      });
    } catch (error) {
      if (Env.get("NODE_ENV") === "development") console.log(error);
      return new Error(
        error instanceof Error ? error.message : "Não foi possível marcar o lote como falha."
      );
    }
  }

  public async updateTripStatus(tripsImports: TripInserted[]): Promise<void | Error> {
    let query = "";

    for (const trip of this.tripsPending) {
      const [tripsImportFiltered] = tripsImports.filter(
        (tripsImport) => trip.OrderNumber == tripsImport.OrderNumber
      );
      if (
        tripsImportFiltered.ResultDescription == "Processado" ||
        tripsImportFiltered.ResultDescription == ""
      ) {
        query += `UPDATE trips SET status='success' WHERE id='${trip.id}'; `;
      } else {
        query += `UPDATE trips SET status='failure', notes='${tripsImportFiltered.ResultDescription}' WHERE id='${trip.id}'; `;
      }
    }

    try {
      await Database.rawQuery(query);
    } catch (error) {
      if (error instanceof AxiosError) {
        if (Env.get("NODE_ENV") === "development") console.log(error);
        return new Error("Credenciais inválidas");
      }
      if (Env.get("NODE_ENV") === "development") console.log(error);
      return new Error("Não foi possível obter o token de acesso para importar as viagens.");
    }
  }

  public async tripsByUser({ user_id, organization_id }: TripsByUser): Promise<any[]> {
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
      TripExpectedStartDate: format(trip.TripExpectedStartDate, "dd/MM/yy HH:mm"),
      TripExpectedEndDate: format(trip.TripExpectedEndDate, "dd/MM/yy HH:mm"),
    }));

    return tripsParsed;
  }

  /**
   * Conta quantas viagens pendentes existem para o usuário
   */
  public async getPendingTripsCount({
    user_id,
    organization_id,
  }: {
    user_id: string;
    organization_id: string;
  }): Promise<number> {
    const count = await Trip.query()
      .where("user_id", user_id)
      .where("organization_id", organization_id)
      .where("status", "pending")
      .count("* as total");

    return count[0].$extras.total;
  }

  /**
   * Notifica o usuário sobre o status do processamento
   * Aqui você pode implementar notificação por email, websocket, etc.
   */
  public async notifyUser({
    user,
    message,
    status,
    totalProcessed,
    totalErrors,
  }: NotifyUserProps): Promise<void> {
    try {
      // TODO: Implementar notificação por email
      // Por enquanto, apenas log no console
      console.log(`📧 Notificação para ${user.first_name}:`, {
        message,
        status,
        totalProcessed,
        totalErrors,
        timestamp: new Date().toISOString(),
      });

      await Notification.create({
        to_id: user.id,
        subject: "Processamento de viagens",
        message,
      });
    } catch (error) {
      console.error("Erro ao enviar notificação:", error);
    }
  }

  private newCheckAppVehiclePlate(vehicle_plate: string): string | null {
    const [app] = this.apps.filter((app) => {
      return app.cod_integration == vehicle_plate;
    });
    if (app) {
      return app.vehicle_plate;
    }

    return null;
  }

  public async parseTips({
    auth,
    request,
    params: { organization_id },
  }: HttpContextContract): Promise<any> {
    const { trips, code_area_id } = await request.validate(TripUploadValidator);

    //TODO: Verificar se o código da área existe e se pertence à organização

    const codeArea = await CodeArea.query()
      .where("id", code_area_id)
      .where("organization_id", organization_id)
      .first();

    if (!codeArea) {
      return new Error("Código da área não encontrado ou não pertence à organização");
    }

    const apps = await App.query()
      .select("cod_integration", "vehicle_plate")
      .where("organization_id", organization_id);

    this.apps = apps.map((app) => ({
      cod_integration: app.cod_integration,
      vehicle_plate: app.vehicle_plate,
    }));

    const __trips: any = [];
    for (const row of trips.split(/\r?\n/gm)) {
      if (!row) continue;

      const r = row.split(/;/gm);
      const t = (idx: number) => normalizeCsvTextField(r[idx] ?? "");

      const checkAppVehiclePlate = this.newCheckAppVehiclePlate(t(1));

      const trip = {
        TripInitialAreaIntegrationCode: codeArea.TripInitialAreaIntegrationCode,
        TripEndAreaIntegrationCode: codeArea.TripEndAreaIntegrationCode,
        TripCode: checkAppVehiclePlate ?? t(1),
        TripName: t(1),
        TripExpectedStartDate: parse.date(t(2)),
        TripExpectedEndDate: parse.date(t(3)),
        TripToleranceToAnticipateOpening: 120, //conf
        TripToleranceToDelayOpening: 120, //conf
        TripMaximumTime: 3600, //conf
        TripIdColor: 1, //conf
        TripAppIntegrationCode: checkAppVehiclePlate ?? t(1),
        ClientIntegrationCode: t(4),
        ClientType: 1, //conf
        ClientTradingName: t(6),
        OrderNumber: t(5),
        OrderDocument: t(5),
        ServiceOrderNumber: t(5),
        ServiceIntegrationCode: "entrega", //conf
        ClientAddresIntegrationCode: `${t(4)}-${t(9)}`,
        ClientAddresName: `${t(4)}-${t(9)}`,
        ServiceAddressNumber: t(8),
        ServiceAddressCountry: 29, //conf
        ServiceAddressState: t(11),
        ServiceAddressCity: t(10),
        ServiceAddressDistrict: t(9),
        ServiceAddress: t(7),
        ServiceAddressLatitude: "",
        ServiceAddressLongitude: "",
        notes: checkAppVehiclePlate ? null : "Veículo não encontrado",
        status: checkAppVehiclePlate ? "pending" : "failure",
        organization_id,
        user_id: auth.user?.id,
      };
      __trips.push(trip);
    }

    return __trips;
  }
}
