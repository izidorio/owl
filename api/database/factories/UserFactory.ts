import User from "App/Modules/Users/Models/User";
import Factory from "@ioc:Adonis/Lucid/Factory";
import crypto from "node:crypto";

export const UserFactory = Factory.define(User, async ({ faker }) => {
  return {
    first_name: faker.name.firstName(),
    last_name: faker.name.lastName(),
    document: faker.helpers.unique(() => faker.finance.account(11)),
    email: faker.helpers.unique(() => faker.internet.email()),
    phone: faker.helpers.unique(() => faker.phone.number("###########")),
    password: "secret",
    salt: crypto.randomBytes(16).toString("hex"),
    status: true,
  };
}).build();
