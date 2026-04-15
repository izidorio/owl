import { DateTime } from "luxon";
import { column, BaseModel, LucidModel } from "@ioc:Adonis/Lucid/Orm";
import { SnakeCaseNamingStrategy } from "@ioc:Adonis/Lucid/Orm";

class PascalCaseNamingStrategy extends SnakeCaseNamingStrategy {
  public columnName(_: LucidModel, attributeName: string): string {
    return attributeName;
  }
}

BaseModel.namingStrategy = new PascalCaseNamingStrategy();

/** Serializa valor para coluna `json` do PostgreSQL (evita "invalid input syntax for type json"). */
function prepareJsonColumn(value: unknown): string | null {
  if (value === null || value === undefined) {
    return null;
  }
  try {
    return JSON.stringify(value, (_key, v) => (typeof v === "bigint" ? v.toString() : v));
  } catch {
    return JSON.stringify({
      error: "Falha ao serializar valor para log",
      hint: "Possível referência circular ou tipo não suportado",
    });
  }
}

function consumeJsonColumn(value: unknown): unknown {
  if (value === null || value === undefined) {
    return null;
  }
  if (typeof value === "string") {
    return JSON.parse(value);
  }
  return value;
}

export default class Logs extends BaseModel {
  public static table = "_logs";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public urls: string;

  @column()
  public method: string;

  @column()
  public status: string;

  @column({
    prepare: prepareJsonColumn,
    consume: consumeJsonColumn,
  })
  public payload: unknown;

  @column({
    prepare: prepareJsonColumn,
    consume: consumeJsonColumn,
  })
  public response: unknown;

  
  @column.dateTime({ autoCreate: true })
  public created_at: DateTime;
}
