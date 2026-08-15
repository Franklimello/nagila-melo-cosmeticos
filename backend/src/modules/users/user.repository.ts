import { UserModel, type UserDocument } from "@/modules/users/user.model";

export interface CreateUserInput {
  firebaseUid: string;
  email: string;
  name: string;
  avatarUrl: string | null;
}

export interface UpdateUserProfileInput {
  name?: string;
  phone?: string;
  cpf?: string;
}

function findByFirebaseUid(firebaseUid: string): Promise<UserDocument | null> {
  return UserModel.findOne({ firebaseUid }).exec();
}

function findById(id: string): Promise<UserDocument | null> {
  return UserModel.findById(id).exec();
}

function create(input: CreateUserInput): Promise<UserDocument> {
  return new UserModel(input).save();
}

function updateProfile(id: string, input: UpdateUserProfileInput): Promise<UserDocument | null> {
  return UserModel.findByIdAndUpdate(id, { $set: input }, { returnDocument: "after" }).exec();
}

export const userRepository = { findByFirebaseUid, findById, create, updateProfile };
