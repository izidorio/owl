import { HttpContextContract } from "@ioc:Adonis/Core/HttpContext";
import { AddressValidator } from "../Validators";
import Address from "../Models/Address";
import Database from "@ioc:Adonis/Lucid/Database";

export default class AddressesController {
  public async addressesOwner({ params: { id } }: HttpContextContract) {
    return Address.query().where("owner_id", id).orderBy("favorite", "desc");
  }

  public async addressesFavorite({ response, params: { id } }: HttpContextContract) {
    const address = await Address.query().where("id", id).firstOrFail();

    await Database.rawQuery(
      `
      UPDATE addresses SET favorite = false
      WHERE owner_id = :owner_id;
    `,
      { owner_id: address.owner_id! }
    );

    await Database.rawQuery(
      `
      UPDATE addresses SET favorite = true
      WHERE id = :id AND owner_id = :owner_id;
    `,
      { id, owner_id: address.owner_id! }
    );

    return response.status(200).send({ message: "Endereço favoritado com sucesso." });
  }

  public async index({ paginate }: HttpContextContract) {
    const addresses = await Address.query()
      .orderBy("favorite", "desc")
      .paginate(paginate.page, paginate.per_page);

    return addresses.serialize({
      fields: { omit: ["tenant_id", "user_id"] },
    });
  }

  public async store({ auth, request }: HttpContextContract) {
    const { ...data } = await request.validate(AddressValidator);
    if (data.favorite) {
      const isAddressFavorite = await Address.query().where("favorite", true).first();

      if (isAddressFavorite) {
        await Address.query().where("favorite", true).update({ favorite: false });
      }
    }

    const address = await Address.create({
      ...data,
      user_id: auth.user?.id,
    });

    return address.serialize({
      fields: { omit: ["user_id"] },
    });
  }

  public async show({ params: { id } }: HttpContextContract) {
    return await Address.findOrFail(id);
  }

  public async update({ auth, request, params: { id } }: HttpContextContract) {
    let { ...data } = await request.validate(AddressValidator);

    const address = await Address.findOrFail(id);

    await address.merge({ ...data, user_id: auth.user?.id }).save();
    return address;
  }

  public async destroy({ params: { id }, response }: HttpContextContract) {
    const address = await Address.findOrFail(id);
    const { owner_id } = address;

    await address.delete();

    const addresses = await Address.query()
      .select("id", "favorite")

      .andWhere("owner_id", owner_id!)
      .orderBy("created_at", "desc");

    if (addresses && addresses.length > 0) {
      const isAddressFavorite = addresses.find((address) => address.favorite === true);

      if (!isAddressFavorite) {
        await Address.query()

          .andWhere("id", addresses[0].id)
          .update({ favorite: true });
      }
    }

    return response.status(204);
  }
}
