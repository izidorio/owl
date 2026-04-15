import { RequestContract } from "@ioc:Adonis/Core/Request";
import Settings from "../Models/Settings";

interface IsUniqueKeyProps {
  request: RequestContract;
  id?: string;
}

export class SettingsService {
  /**
   * Tamanho do lote para envio de viagens (chave BATCH_SIZE em _settings).
   */
  public async getBatchSize(defaultValue = 10): Promise<number> {
    const row = await Settings.query().where("key", "BATCH_SIZE").first();
    if (!row?.value) return defaultValue;
    const n = parseInt(row.value, 10);
    if (Number.isNaN(n)) return defaultValue;
    return Math.max(1, n);
  }

  public async isUniqueKey({ request, id }: IsUniqueKeyProps): Promise<Error | void> {
    const { key } = request.body();

    const query = Settings.query().select("id").where("key", key);

    if (id) query.andWhereNot("id", id);

    if (await query.first()) {
      return new Error("já existe uma configuração com esta chave");
    }
  }
}
