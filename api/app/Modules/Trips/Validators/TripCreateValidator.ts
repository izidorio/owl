import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { commonMessages } from "../../../Common";

export class TripCreateValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    email: schema.string({}, [rules.email()]),
    password: schema.string({ trim: true }),
    organization_id: schema.string({}, [rules.uuid()]),
  });

  public messages = { ...commonMessages };
}
