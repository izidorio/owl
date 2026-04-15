import Organization from "App/Modules/Organizations/Models/Organization";
import Factory from "@ioc:Adonis/Lucid/Factory";
import { UserFactory } from "./UserFactory";

export const OrganizationFactory = Factory.define(Organization, ({ faker }) => {
  return {
    name: faker.company.name(),
    cod_integration: faker.helpers.unique(() => faker.finance.iban()),
  };
})
  .relation("user", () => UserFactory)
  .build();
