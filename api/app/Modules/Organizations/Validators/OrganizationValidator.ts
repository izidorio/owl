import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class OrganizationValidator {
  constructor(protected ctx: HttpContextContract) {}

  public refs = schema.refs({
    id: this.ctx.params.id || null,
  });

  public schema = schema.create({
    name: schema.string({ trim: true }, [
      rules.unique({
        table: "organizations",
        column: "name",
        whereNot: {
          id: this.refs.id,
        },
      }),
    ]),
    cod_integration: schema.string({ trim: true }, [
      rules.unique({
        table: "organizations",
        column: "cod_integration",
        whereNot: {
          id: this.refs.id,
        },
      }),
    ]),
  });

  public messages = { ...commonMessages };
}
