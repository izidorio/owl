import BaseSchema from "@ioc:Adonis/Lucid/Schema";

//trip_area_code

export default class extends BaseSchema {
  protected tableName = "trips";

  public async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string("TripInitialAreaIntegrationCode");
      table.string("TripEndAreaIntegrationCode");
    });
  }

  public async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.dropColumn("TripInitialAreaIntegrationCode");
      table.dropColumn("TripEndAreaIntegrationCode");
    });
  }
}
