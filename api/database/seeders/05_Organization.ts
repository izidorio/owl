import BaseSeeder from "@ioc:Adonis/Lucid/Seeder";
import { OrganizationFactory } from "Database/factories";

export default class extends BaseSeeder {
  public async run() {
    await OrganizationFactory.merge({ name: "Sincero", cod_integration: "UOGZ" })
      .with("user")
      .create();
  }
}
