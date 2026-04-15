import { DateTime } from "luxon";
import { column, BaseModel, belongsTo, BelongsTo } from "@ioc:Adonis/Lucid/Orm";
import User from "App/Modules/Users/Models/User";

export default class Organization extends BaseModel {
  public static table = "organizations";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public name: string;

  @column()
  public cod_integration: string;

  @column()
  public user_id: string;

  @belongsTo(() => User, { foreignKey: "user_id" })
  public user: BelongsTo<typeof User>;

  @column.dateTime({ autoCreate: true, serializeAs: null })
  public createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: null })
  public updatedAt: DateTime;
}
