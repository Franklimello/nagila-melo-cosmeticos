import type { VerifiedFirebaseUser } from "@/integrations/firebase/admin";
import { userRepository, type UpdateUserProfileInput } from "@/modules/users/user.repository";
import type { UserDocument } from "@/modules/users/user.model";
import type { UserDTO } from "@/modules/users/user.types";
import { AppError } from "@/shared/errors";

type UserWithId = UserDocument;

// The only "signup"/"login" entry point: Google Sign-In (docs/TECH-STACK.md §6).
// A verified Firebase identity always resolves to an internal user record —
// created on first sight, reused afterwards. There is no separate registration form.
async function findOrCreateFromFirebaseUser(firebaseUser: VerifiedFirebaseUser): Promise<UserWithId> {
  const existing = await userRepository.findByFirebaseUid(firebaseUser.uid);

  if (existing) {
    return existing;
  }

  if (!firebaseUser.email) {
    throw new AppError("EMAIL_REQUIRED", "Google account did not provide an email address.", 400);
  }

  return userRepository.create({
    firebaseUid: firebaseUser.uid,
    email: firebaseUser.email,
    name: firebaseUser.name ?? firebaseUser.email.split("@")[0]!,
    avatarUrl: firebaseUser.picture,
  });
}

async function updateProfile(userId: string, input: UpdateUserProfileInput): Promise<UserWithId> {
  const updated = await userRepository.updateProfile(userId, input);

  if (!updated) {
    throw new AppError("USER_NOT_FOUND", "User not found.", 404);
  }

  return updated;
}

function toDTO(user: UserWithId): UserDTO {
  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl ?? null,
    phone: user.phone ?? null,
    cpf: user.cpf ?? null,
    role: user.role as UserDTO["role"],
    status: user.status as UserDTO["status"],
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString(),
  };
}

export const userService = { findOrCreateFromFirebaseUser, updateProfile, toDTO };
export type { UserWithId };
