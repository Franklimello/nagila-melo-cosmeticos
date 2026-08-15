import { addressRepository, type AddressInput } from "@/modules/addresses/address.repository";
import type { AddressDocument } from "@/modules/addresses/address.model";
import type { AddressDTO } from "@/modules/addresses/address.types";
import { AppError } from "@/shared/errors";

type AddressWithId = AddressDocument;

async function list(userId: string): Promise<AddressWithId[]> {
  return addressRepository.listByUser(userId);
}

async function create(userId: string, input: AddressInput): Promise<AddressWithId> {
  // First address for the user becomes the default automatically.
  const existing = await addressRepository.listByUser(userId);
  const shouldBeDefault = input.isDefault || existing.length === 0;

  const created = await addressRepository.create(userId, { ...input, isDefault: shouldBeDefault });

  if (shouldBeDefault) {
    await addressRepository.clearDefaultForUser(userId, created._id.toString());
  }

  return created;
}

async function update(id: string, userId: string, input: Partial<AddressInput>): Promise<AddressWithId> {
  const updated = await addressRepository.updateForUser(id, userId, input);

  if (!updated) {
    throw new AppError("ADDRESS_NOT_FOUND", "Address not found.", 404);
  }

  if (input.isDefault) {
    await addressRepository.clearDefaultForUser(userId, id);
  }

  return updated;
}

async function remove(id: string, userId: string): Promise<void> {
  const deleted = await addressRepository.deleteForUser(id, userId);

  if (!deleted) {
    throw new AppError("ADDRESS_NOT_FOUND", "Address not found.", 404);
  }
}

function toDTO(address: AddressWithId): AddressDTO {
  return {
    id: address._id.toString(),
    zipCode: address.zipCode,
    street: address.street,
    number: address.number,
    complement: address.complement ?? null,
    neighborhood: address.neighborhood,
    city: address.city,
    state: address.state,
    isDefault: address.isDefault,
    createdAt: address.createdAt.toISOString(),
    updatedAt: address.updatedAt.toISOString(),
  };
}

export const addressService = { list, create, update, remove, toDTO };
