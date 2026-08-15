import { AddressModel, type AddressDocument } from "@/modules/addresses/address.model";

export interface AddressInput {
  zipCode: string;
  street: string;
  number: string;
  complement?: string | null;
  neighborhood: string;
  city: string;
  state: string;
  isDefault?: boolean;
}

function listByUser(userId: string): Promise<AddressDocument[]> {
  return AddressModel.find({ userId }).sort({ isDefault: -1, createdAt: -1 }).exec();
}

function findByIdForUser(id: string, userId: string): Promise<AddressDocument | null> {
  return AddressModel.findOne({ _id: id, userId }).exec();
}

function create(userId: string, input: AddressInput): Promise<AddressDocument> {
  return new AddressModel({ ...input, userId }).save();
}

function updateForUser(
  id: string,
  userId: string,
  input: Partial<AddressInput>,
): Promise<AddressDocument | null> {
  return AddressModel.findOneAndUpdate(
    { _id: id, userId },
    { $set: input },
    { returnDocument: "after" },
  ).exec();
}

function deleteForUser(id: string, userId: string): Promise<AddressDocument | null> {
  return AddressModel.findOneAndDelete({ _id: id, userId }).exec();
}

function clearDefaultForUser(userId: string, exceptId?: string) {
  return AddressModel.updateMany(
    { userId, _id: { $ne: exceptId }, isDefault: true },
    { $set: { isDefault: false } },
  ).exec();
}

export const addressRepository = {
  listByUser,
  findByIdForUser,
  create,
  updateForUser,
  deleteForUser,
  clearDefaultForUser,
};
