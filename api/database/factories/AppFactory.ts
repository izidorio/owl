import App from "App/Modules/Apps/Models/App";
import Factory from "@ioc:Adonis/Lucid/Factory";
import { UserFactory } from "./UserFactory";
import { OrganizationFactory } from "./OrganizationFactory";

export const AppFactory = Factory.define(App, ({ faker }) => {
  return {
    name: faker.company.name(),
    cod_integration: faker.helpers.unique(() => faker.finance.iban()),
    vehicle_plate: faker.helpers.unique(() => faker.vehicle.vrm()),
  };
})
  .relation("organization", () => OrganizationFactory)
  .relation("user", () => UserFactory)
  .build();
