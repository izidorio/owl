import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export const shape = {
  name: schema.string({ trim: true }, [rules.required()]),
  role_ids: schema.array().members(schema.string()),
};

export class UserValidator {
  constructor(protected ctx?: HttpContextContract) {}

  public schema = schema.create({
    first_name: schema.string({ trim: true }, [rules.required()]),
    last_name: schema.string({ trim: true }),
    role_ids: schema.array([rules.nullable()]).members(schema.string()),
    organization_ids: schema.array([rules.nullable()]).members(schema.string()),
    email: schema.string({ trim: true }, [rules.email()]),
    status: schema.boolean.optional(),
  });

  public messages = { ...commonMessages };
}
