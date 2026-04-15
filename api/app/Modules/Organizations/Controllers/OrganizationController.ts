import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { OrganizationValidator } from "../Validators";
import Organization from "../Models/Organization";
import Database from "@ioc:Adonis/Lucid/Database";

export default class OrganizationController {
  public async index({}: HttpContextContract) {
    return Organization.query().orderBy("name", "asc");
  }
  public async organizationsByUser({ params: { user_id } }: HttpContextContract) {
    const organizations = await Database.rawQuery(
      `
      SELECT organizations.id, organizations.name
      FROM organization_user
      INNER JOIN users ON users.id = organization_user.user_id
      INNER JOIN organizations on organizations.id = organization_user.organization_id
      WHERE users.id = :user_id
      ORDER BY organizations.name ASC
    `,
      { user_id }
    );

    return organizations.rows;
  }

  public async store({ auth, request }: HttpContextContract) {
    const { ...data } = await request.validate(OrganizationValidator);

    const address = await Organization.create({
      ...data,
      user_id: auth.user?.id,
    });

    return address.serialize({
      fields: { omit: ["user_id"] },
    });
  }

  public async show({ params: { id } }: HttpContextContract) {
    return await Organization.findOrFail(id);
  }

  public async update({ auth, request, params: { id } }: HttpContextContract) {
    let { ...data } = await request.validate(OrganizationValidator);

    const address = await Organization.findOrFail(id);

    await address.merge({ ...data, user_id: auth.user?.id }).save();
    return address;
  }

  public async destroy({ params: { id }, response }: HttpContextContract) {
    const address = await Organization.findOrFail(id);

    await address.delete();

    return response.status(204);
  }
}
