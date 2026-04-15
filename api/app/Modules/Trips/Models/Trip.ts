import { DateTime } from "luxon";
import { column, BaseModel, belongsTo, BelongsTo, LucidModel } from "@ioc:Adonis/Lucid/Orm";
import User from "App/Modules/Users/Models/User";
import CodeArea from "App/Modules/CodeAreas/Models/CodeArea";
import { SnakeCaseNamingStrategy } from "@ioc:Adonis/Lucid/Orm";

class PascalCaseNamingStrategy extends SnakeCaseNamingStrategy {
  public columnName(_: LucidModel, attributeName: string): string {
    return attributeName;
  }
}

BaseModel.namingStrategy = new PascalCaseNamingStrategy();

export default class Organization extends BaseModel {
  public static table = "trips";

  @column({ isPrimary: true })
  public id: string;

  @column()
  public TripCode: string;

  @column()
  public TripName: string;

  @column.dateTime()
  public TripExpectedStartDate: DateTime;

  @column.dateTime()
  public TripExpectedEndDate: DateTime;

  @column()
  public TripToleranceToAnticipateOpening: number;

  @column()
  public TripToleranceToDelayOpening: number;

  @column()
  public TripMaximumTime: number;

  @column()
  public TripIdColor: number;

  @column()
  public TripAppIntegrationCode: string;

  @column()
  public ClientIntegrationCode: string;

  @column()
  public ClientType: string;

  @column()
  public ClientTradingName: string;

  @column()
  public OrderNumber: string;

  @column()
  public ServiceOrderNumber: string;

  @column()
  public OrderDocument: string;

  @column()
  public ServiceIntegrationCode: string;

  @column()
  public TripInitialAreaIntegrationCode: string;

  @column()
  public TripEndAreaIntegrationCode: string;

  @column()
  public ClientAddresIntegrationCode: string;

  @column()
  public ClientAddresName: string;

  @column()
  public ServiceAddressNumber: string;

  @column()
  public ServiceAddressCountry: string;

  @column()
  public ServiceAddressState: string;

  @column()
  public ServiceAddressCity: string;

  @column()
  public ServiceAddressDistrict: string;

  @column()
  public ServiceAddress: string;

  @column()
  public ServiceAddressLatitude: string;

  @column()
  public ServiceAddressLongitude: string;

  @column()
  public notes: string;

  @column()
  public status: string;

  @column()
  public user_id: string;

  @column()
  public organization_id: string;

  @belongsTo(() => Organization, { foreignKey: "organization_id" })
  public organization: BelongsTo<typeof Organization>;

  @belongsTo(() => User, { foreignKey: "user_id" })
  public user: BelongsTo<typeof User>;

  @belongsTo(() => CodeArea, {
    foreignKey: "TripInitialAreaIntegrationCode",
    localKey: "TripInitialAreaIntegrationCode",
  })
  public initialCodeArea: BelongsTo<typeof CodeArea>;

  @belongsTo(() => CodeArea, {
    foreignKey: "TripEndAreaIntegrationCode",
    localKey: "TripEndAreaIntegrationCode",
  })
  public endCodeArea: BelongsTo<typeof CodeArea>;

  @column.dateTime({ autoCreate: true, serializeAs: null })
  public created_at: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: null })
  public updated_at: DateTime;
}
