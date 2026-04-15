import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { AppValidator } from "../Validators";
import App from "../Models/App";

export default class AppController {
  public async index({}: HttpContextContract) {
    return App.query()
      .preload("organization", (sq) => sq.select("id", "name").orderBy("name", "asc"))
      .orderBy("name", "asc");
  }

  public async store({ auth, request }: HttpContextContract) {
    const { organization_id, cod_integration } = await request.validate(AppValidator);

    const address = await App.create({
      cod_integration: cod_integration,
      vehicle_plate: cod_integration,
      organization_id,
      user_id: auth.user?.id,
    });

    return address.serialize({
      fields: { omit: ["user_id"] },
    });
  }

  public async show({ params: { id } }: HttpContextContract) {
    return await App.findOrFail(id);
  }

  public async update({ auth, request, params: { id } }: HttpContextContract) {
    let { cod_integration, organization_id } = await request.validate(AppValidator);

    const address = await App.findOrFail(id);

    await address
      .merge({
        cod_integration: cod_integration,
        vehicle_plate: cod_integration,
        organization_id,
        user_id: auth.user?.id,
      })
      .save();
    return address;
  }

  public async destroy({ params: { id }, response }: HttpContextContract) {
    const address = await App.findOrFail(id);

    await address.delete();

    return response.status(204);
  }
}
