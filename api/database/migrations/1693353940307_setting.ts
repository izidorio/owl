import BaseSchema from "@ioc:Adonis/Lucid/Schema";

export default class extends BaseSchema {
  protected tableName = "_settings";

  public async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid("id").primary().defaultTo(this.db.rawQuery("uuid_generate_v4()").knexQuery);
      table.string("key", 100).notNullable().unique();
      table.text("value").notNullable();
      table.timestamp("created_at", { useTz: true }).notNullable();
      table.timestamp("updated_at", { useTz: true }).notNullable();
    });

    this.defer(async (db) => {
      const now = new Date();
      await db.insertQuery().table(this.tableName).insert({
        key: "BATCH_SIZE",
        value: "10",
        created_at: now,
        updated_at: now,
      });
      await db.insertQuery().table(this.tableName).insert({
        key: "DEBUG_PAYLOAD",
        value: "false",
        created_at: now,
        updated_at: now,
      });
    });
  }

  public async down() {
    this.schema.dropTable(this.tableName);
  }
}
