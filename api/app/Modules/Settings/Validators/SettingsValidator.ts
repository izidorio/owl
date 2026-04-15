import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class SettingsValidator {
  constructor(protected ctx?: HttpContextContract) {}

  public schema = schema.create({
    key: schema.string({ trim: true }, [rules.required(), rules.maxLength(100)]),
    value: schema.string({ trim: true }, [rules.required()]),
  });

  public messages = { ...commonMessages };
}
