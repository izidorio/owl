import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import CodeArea from "../Models/CodeArea";
import { CodeAreaValidator } from "../Validators";
import { CodeAreaService } from "../Services/CodeAreaService";

export default class CodeAreasController {
  private service: CodeAreaService;

  constructor() {
    this.service = new CodeAreaService();
  }

  public async index({}: HttpContextContract) {
    return CodeArea.query()
      .preload("organization", (sq) => sq.select("id", "name").orderBy("name", "asc"))
      .orderBy("name", "asc");
  }

  public async codeAreasByOrganization({ params: { organization_id } }: HttpContextContract) {
    return CodeArea.query().where("organization_id", organization_id).orderBy("name", "asc");
  }

  public async store({ auth, request, response }: HttpContextContract) {
    const data = await request.validate(CodeAreaValidator);

    const isUniqueCodeArea = await this.service.isUniqueCodeArea({ auth, request });
    if (isUniqueCodeArea && isUniqueCodeArea instanceof Error) {
      return response.badRequest({ message: isUniqueCodeArea.message });
    }

    const codeArea = await CodeArea.create({
      ...data,
      user_id: auth.user!.id,
    });

    return codeArea.serialize({
      fields: {
        omit: ["created_at", "updated_at"],
      },
    });
  }

  public async show({ params }: HttpContextContract) {
    const codeArea = await CodeArea.query()
      .preload("organization", (sq) => sq.select("id", "name").orderBy("name"))
      .preload("user", (sq) => sq.select("id", "first_name", "last_name").orderBy("first_name"))
      .where("id", params.id)
      .firstOrFail();

    return codeArea.serialize({
      fields: { omit: ["created_at", "updated_at"] },
      relations: {
        organization: { fields: { omit: ["id"] } },
        user: { fields: { omit: ["id"] } },
      },
    });
  }

  public async update({ auth, request, response, params }: HttpContextContract) {
    const data = await request.validate(CodeAreaValidator);
    const codeArea = await CodeArea.findOrFail(params.id);

    const isUniqueCodeArea = await this.service.isUniqueCodeArea({ auth, request, id: params.id });
    if (isUniqueCodeArea && isUniqueCodeArea instanceof Error) {
      return response.badRequest({ message: isUniqueCodeArea.message });
    }

    await codeArea.merge(data).save();

    return codeArea.serialize({
      fields: { omit: ["created_at", "updated_at"] },
    });
  }

  public async destroy({ params, response }: HttpContextContract) {
    const codeArea = await CodeArea.findOrFail(params.id);
    await codeArea.delete();

    return response.noContent();
  }
}
