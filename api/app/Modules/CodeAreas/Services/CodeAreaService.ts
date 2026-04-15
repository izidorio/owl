import { RequestContract } from "@ioc:Adonis/Core/Request";
import { AuthContract } from "@ioc:Adonis/Addons/Auth";
import CodeArea from "../Models/CodeArea";

interface IsUniqueCodeAreaProps {
  auth: AuthContract;
  request: RequestContract;
  id?: string;
}

export class CodeAreaService {
  public async isUniqueCodeArea({ request, id }: IsUniqueCodeAreaProps): Promise<Error | void> {
    const { name, organization_id } = request.body();

    const existCodeArea = CodeArea.query()
      .select("id")
      .where("name", name)
      .where("organization_id", organization_id);

    if (id) existCodeArea.andWhereNot("id", id);

    if (await existCodeArea.first()) {
      return new Error("já existe uma área de código com este nome nesta organização");
    }
  }

  public async findById(id: string): Promise<Partial<CodeArea> | null> {
    const codeArea = await CodeArea.query()
      .preload("organization", (sq) => sq.select("id", "name"))
      .preload("user", (sq) => sq.select("id", "first_name", "last_name"))
      .where("id", id)
      .firstOrFail();

    return codeArea.serialize({
      fields: {
        omit: ["created_at", "updated_at"],
      },
      relations: {
        organization: {
          fields: {
            pick: ["id", "name"],
          },
        },
        user: {
          fields: {
            pick: ["id", "first_name", "last_name"],
          },
        },
      },
    });
  }
}
