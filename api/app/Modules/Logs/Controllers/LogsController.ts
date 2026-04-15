import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import Logs from "../Models/Logs";

export default class LogsController {
  public async index({ paginate }: HttpContextContract) {
    const { page, per_page } = paginate;

    return Logs.query()
      .select("id", "urls", "method", "status", "payload", "response", "created_at")
      .orderBy("created_at", "desc")
      .paginate(page, per_page);
  }

  public async destroy({ params, response }: HttpContextContract) {
    const log = await Logs.findOrFail(params.id);
    await log.delete();

    return response.noContent();
  }

  public async purge({ response }: HttpContextContract) {
    await Logs.query().delete();

    return response.noContent();
  }
}
