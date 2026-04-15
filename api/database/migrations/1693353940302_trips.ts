import BaseSchema from "@ioc:Adonis/Lucid/Schema";

export default class extends BaseSchema {
  protected tableName = "trips";

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid("id").primary().defaultTo(this.db.rawQuery("uuid_generate_v4()").knexQuery);
      table.string("TripCode");
      table.string("TripName");
      table.timestamp("TripExpectedStartDate", { useTz: true });
      table.timestamp("TripExpectedEndDate", { useTz: true });
      table.integer("TripToleranceToAnticipateOpening").defaultTo(120);
      table.integer("TripToleranceToDelayOpening").defaultTo(120);
      table.integer("TripMaximumTime").defaultTo(3600);
      table.integer("TripIdColor").defaultTo(1);
      table.string("TripAppIntegrationCode");
      table.string("ClientIntegrationCode");
      table.integer("ClientType");
      table.string("ClientTradingName");
      table.string("OrderNumber");
      table.string("OrderDocument");
      table.string("ServiceIntegrationCode");
      table.string("ClientAddresIntegrationCode");
      table.string("ClientAddresName");
      table.string("ServiceAddressNumber");
      table.integer("ServiceAddressCountry").defaultTo(29);
      table.string("ServiceAddressState");
      table.string("ServiceAddressCity");
      table.string("ServiceAddressDistrict");
      table.string("ServiceAddress");
      table.string("ServiceAddressLatitude");
      table.string("ServiceAddressLongitude");
      table.string("notes");
      table.string("status").defaultTo("pending");

      table.uuid("organization_id").references("id").inTable("organizations").onDelete("CASCADE");

      /**
       * Uses timestamptz for PostgreSQL and DATETIME2 for MSSQL
       */
      table.timestamp("created_at", { useTz: true });
      table.timestamp("updated_at", { useTz: true });
      table.uuid("user_id").references("id").inTable("users").onDelete("SET NULL");
    });
  }

  public async down() {
    this.schema.dropTable(this.tableName);
  }
}
