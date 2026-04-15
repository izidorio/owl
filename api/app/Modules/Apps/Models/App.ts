import { DateTime } from "luxon";
import { column, BaseModel, belongsTo, BelongsTo } from "@ioc:Adonis/Lucid/Orm";
import User from "App/Modules/Users/Models/User";
import Organization from "App/Modules/Organizations/Models/Organization";

export default class App extends BaseModel {
  public static table = "apps";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public name: string;

  @column()
  public cod_integration: string;

  @column()
  public vehicle_plate: string;

  @column()
  public user_id: string;

  @column()
  public organization_id: string;

  @belongsTo(() => Organization, { foreignKey: "organization_id", localKey: "id" })
  public organization: BelongsTo<typeof Organization>;

  @belongsTo(() => User, { foreignKey: "user_id" })
  public user: BelongsTo<typeof User>;

  @column.dateTime({ autoCreate: true, serializeAs: null })
  public created_at: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: null })
  public updated_at: DateTime;
}
