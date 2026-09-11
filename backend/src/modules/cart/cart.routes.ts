import { Router } from "express";

import { requireAuth } from "@/middleware/auth.middleware";
import { loadUser } from "@/middleware/authorize.middleware";
import {
  addItemToMyCart,
  clearMyCart,
  getMyCart,
  removeMyCartItem,
  syncMyCart,
  updateMyCartItem,
} from "@/modules/cart/cart.controller";

export const cartRouter = Router();

// Todas as rotas de persistência de carrinho no backend são restritas ao usuário autenticado.
cartRouter.use(requireAuth, loadUser);

cartRouter.get("/", getMyCart);
cartRouter.post("/items", addItemToMyCart);
cartRouter.patch("/items/:productId", updateMyCartItem);
cartRouter.delete("/items/:productId", removeMyCartItem);
cartRouter.delete("/", clearMyCart);
cartRouter.post("/sync", syncMyCart);
