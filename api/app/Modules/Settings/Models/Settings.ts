import { DateTime } from "luxon";
import { column, BaseModel, LucidModel } from "@ioc:Adonis/Lucid/Orm";
import { SnakeCaseNamingStrategy } from "@ioc:Adonis/Lucid/Orm";

class PascalCaseNamingStrategy extends SnakeCaseNamingStrategy {
  public columnName(_: LucidModel, attributeName: string): string {
    return attributeName;
  }
}

BaseModel.namingStrategy = new PascalCaseNamingStrategy();


export default class Settings extends BaseModel {
  public static table = "_settings";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public key: string;

  @column()
  public value: string;
  
  @column.dateTime({ autoCreate: true, serializeAs: null })
  public created_at: DateTime;

  @column.dateTime({ autoUpdate: true, serializeAs: null })
  public updated_at: DateTime;
}
