import { DateTime } from "luxon";
import { column, BaseModel, belongsTo, BelongsTo, LucidModel } from "@ioc:Adonis/Lucid/Orm";
import Organization from "App/Modules/Organizations/Models/Organization";
import User from "App/Modules/Users/Models/User";
import { SnakeCaseNamingStrategy } from "@ioc:Adonis/Lucid/Orm";

class PascalCaseNamingStrategy extends SnakeCaseNamingStrategy {
  public columnName(_: LucidModel, attributeName: string): string {
    return attributeName;
  }
}

BaseModel.namingStrategy = new PascalCaseNamingStrategy();

export default class CodeArea extends BaseModel {
  public static table = "code_areas";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public name: string;

  @column()
  public TripInitialAreaIntegrationCode: string;

  @column()
  public TripEndAreaIntegrationCode: string;

  @column()
  public organization_id: string;

  @column()
  public user_id: string;

  @column.dateTime({ autoCreate: true })
  public created_at: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  public updated_at: DateTime;

  @belongsTo(() => Organization, {
    foreignKey: "organization_id",
    localKey: "id",
  })
  public organization: BelongsTo<typeof Organization>;

  @belongsTo(() => User, {
    foreignKey: "user_id",
    localKey: "id",
  })
  public user: BelongsTo<typeof User>;
}
