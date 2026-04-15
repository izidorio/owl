import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class CodeAreaValidator {
  constructor(protected ctx?: HttpContextContract) {}

  public schema = schema.create({
    name: schema.string({ trim: true }, [rules.required()]),
    TripInitialAreaIntegrationCode: schema.string({ trim: true }, [rules.required()]),
    TripEndAreaIntegrationCode: schema.string({ trim: true }, [rules.required()]),
    organization_id: schema.string({ trim: true }, [
      rules.required(),
      rules.exists({ table: "organizations", column: "id" }),
    ]),
  });

  public messages = { ...commonMessages };
}

export class CodeAreaIndexValidator {
  constructor(protected ctx?: HttpContextContract) {}

  public schema = schema.create({
    filter: schema.string.optional(),
  });

  public messages = { ...commonMessages };
}
