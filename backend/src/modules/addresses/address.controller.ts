import type { Request, Response } from "express";

import { addressService } from "@/modules/addresses/address.service";
import { createAddressSchema, updateAddressSchema } from "@/modules/addresses/address.schema";

export async function listMyAddresses(req: Request, res: Response) {
  const addresses = await addressService.list(req.user!._id.toString());

  res.status(200).json({ data: addresses.map(addressService.toDTO) });
}

export async function createMyAddress(req: Request, res: Response) {
  const input = createAddressSchema.parse(req.body);
  const created = await addressService.create(req.user!._id.toString(), input);

  res.status(201).json({ data: addressService.toDTO(created) });
}

export async function updateMyAddress(req: Request, res: Response) {
  const input = updateAddressSchema.parse(req.body);
  const updated = await addressService.update(req.params.id as string, req.user!._id.toString(), input);

  res.status(200).json({ data: addressService.toDTO(updated) });
}

export async function deleteMyAddress(req: Request, res: Response) {
  await addressService.remove(req.params.id as string, req.user!._id.toString());

  res.status(204).send();
}
