import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import Settings from "../Models/Settings";
import { SettingsValidator } from "../Validators";
import { SettingsService } from "../Services/SettingsService";

export default class SettingsController {
  private service: SettingsService;

  constructor() {
    this.service = new SettingsService();
  }

  public async index({}: HttpContextContract) {
    return Settings.query().orderBy("key", "asc");
  }

  public async store({ request, response }: HttpContextContract) {
    const data = await request.validate(SettingsValidator);

    const isUniqueKey = await this.service.isUniqueKey({ request });
    if (isUniqueKey && isUniqueKey instanceof Error) {
      return response.badRequest({ message: isUniqueKey.message });
    }

    const setting = await Settings.create(data);

    return setting.serialize({
      fields: {
        omit: ["created_at", "updated_at"],
      },
    });
  }

  public async show({ params }: HttpContextContract) {
    const setting = await Settings.findOrFail(params.id);

    return setting.serialize({
      fields: { omit: ["created_at", "updated_at"] },
    });
  }

  public async update({ request, response, params }: HttpContextContract) {
    const data = await request.validate(SettingsValidator);
    const setting = await Settings.findOrFail(params.id);

    const isUniqueKey = await this.service.isUniqueKey({ request, id: params.id });
    if (isUniqueKey && isUniqueKey instanceof Error) {
      return response.badRequest({ message: isUniqueKey.message });
    }

    await setting.merge(data).save();

    return setting.serialize({
      fields: { omit: ["created_at", "updated_at"] },
    });
  }

  public async destroy({ params, response }: HttpContextContract) {
    const setting = await Settings.findOrFail(params.id);
    await setting.delete();

    return response.noContent();
  }
}
