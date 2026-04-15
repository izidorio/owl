import { schema } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class TripUploadValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    trips: schema.string(),
    code_area_id: schema.string(),
  });

  public messages = { ...commonMessages };
}
