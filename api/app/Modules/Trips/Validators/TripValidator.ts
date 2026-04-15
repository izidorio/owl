import { schema } from "@ioc:Adonis/Core/Validator";
import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";

import { commonMessages } from "../../../Common";

export class TripValidator {
  constructor(protected ctx: HttpContextContract) {}

  public schema = schema.create({
    TripCode: schema.string({}),
    TripName: schema.string({}),
    TripExpectedStartDate: schema.string({}),
    TripExpectedEndDate: schema.string({}),
    TripToleranceToAnticipateOpening: schema.number(),
    TripToleranceToDelayOpening: schema.number(),
    TripMaximumTime: schema.number(),
    TripIdColor: schema.number(),
    TripAppIntegrationCode: schema.string({}),
    ClientIntegrationCode: schema.string({}),
    ClientType: schema.string({}),
    ClientTradingName: schema.string({}),
    OrderNumber: schema.string({}),
    OrderDocument: schema.string({}),
    ServiceIntegrationCode: schema.string({}),
    ClientAddresIntegrationCode: schema.string({}),
    ClientAddresName: schema.string({}),
    ServiceAddressNumber: schema.string({}),
    ServiceAddressCountry: schema.string({}),
    ServiceAddressState: schema.string({}),
    ServiceAddressCity: schema.string({}),
    ServiceAddressDistrict: schema.string({}),
    ServiceAddress: schema.string({}),
    ServiceAddressLatitude: schema.string({}),
    ServiceAddressLongitude: schema.string({}),
    notes: schema.string({}),
    status: schema.string({}),
    organization_id: schema.string({}),
  });

  public messages = { ...commonMessages };
}
