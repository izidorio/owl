import { schema, rules } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class AppValidator {
  constructor(protected ctx: HttpContextContract) {}

  public refs = schema.refs({
    id: this.ctx.params.id || null,
    organization_id: this.ctx.request.body().organization_id || null,
  });

  public schema = schema.create({
    organization_id: schema.string({ trim: true }, [rules.uuid()]),
    cod_integration: schema.string({ trim: true }, [
      rules.unique({
        table: "apps",
        column: "cod_integration",
        where: { organization_id: this.refs.organization_id },
        whereNot: {
          id: this.refs.id,
        },
      }),
    ]),
  });

  public messages = { ...commonMessages };
}
