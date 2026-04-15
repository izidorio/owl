import BaseSeeder from "@ioc:Adonis/Lucid/Seeder";
import Organization from "App/Modules/Organizations/Models/Organization";
import { AppFactory } from "Database/factories/AppFactory";

export default class extends BaseSeeder {
  public async run() {
    const organization = await Organization.firstOrFail();

    await AppFactory.merge({
      cod_integration: "RJM-8J26",
      vehicle_plate: "RJM-8J26",
      organization_id: organization.id,
    })
      .with("user")
      .create();

    await AppFactory.merge({
      cod_integration: "LMF-2807",
      vehicle_plate: "LMF-2807",
      organization_id: organization.id,
    })
      .with("user")
      .create();
  }
}
