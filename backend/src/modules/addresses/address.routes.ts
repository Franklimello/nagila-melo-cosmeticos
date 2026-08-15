import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser } from "@/middleware/authorize.middleware";
import {
  createMyAddress,
  deleteMyAddress,
  listMyAddresses,
  updateMyAddress,
} from "@/modules/addresses/address.controller";

export const addressRouter = Router();

// Every route here is scoped to the authenticated user (see address.service.ts) —
// no endpoint accepts an arbitrary userId from the client.
addressRouter.use(requireAuth, loadUser);

addressRouter.get("/", listMyAddresses);
addressRouter.post("/", createMyAddress);
addressRouter.patch("/:id", updateMyAddress);
addressRouter.delete("/:id", deleteMyAddress);
