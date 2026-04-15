import { RequestContract } from "@ioc:Adonis/Core/Request";
import { AuthContract } from "@ioc:Adonis/Addons/Auth";
import User from "../Models/User";
import { UserValidator } from "../Validators";

interface IsSigleUserProps {
  auth: AuthContract;
  request: RequestContract;
  id?: string;
}

export class UserService {
  public async isSigleUser({ request, id }: IsSigleUserProps): Promise<Error | void> {
    const { email } = await request.validate(UserValidator);

    const existEmail = User.query().select("id").where("email", email);

    if (id) existEmail.andWhereNot("id", id);

    if (await existEmail.first()) {
      return new Error("o email informado já está em uso");
    }
  }

  public async findById(id: string): Promise<Partial<User> | null> {
    const user = await User.query().preload("roles").where("id", id).firstOrFail();
    return user.serialize({
      fields: {
        omit: ["user_id", "created_at", "updated_at"],
      },
      relations: {
        roles: {
          fields: {
            pick: ["id", "name"],
          },
        },
      },
    });
  }
}
