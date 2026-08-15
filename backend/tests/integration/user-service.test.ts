import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { userService } from "@/modules/users/user.service";
import { UserModel } from "@/modules/users/user.model";

beforeAll(() => connectMemoryDb("users_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const firebaseUser = {
  uid: "firebase-uid-1",
  email: "ana@example.com",
  name: "Ana Beatriz",
  picture: "https://example.com/ana.jpg",
};

describe("userService.findOrCreateFromFirebaseUser", () => {
  it("creates a new CUSTOMER user on first sign-in", async () => {
    const user = await userService.findOrCreateFromFirebaseUser(firebaseUser);

    expect(user.firebaseUid).toBe(firebaseUser.uid);
    expect(user.email).toBe(firebaseUser.email);
    expect(user.role).toBe("CUSTOMER");
    expect(user.status).toBe("ACTIVE");
  });

  it("reuses the same user on subsequent sign-ins instead of duplicating it", async () => {
    const first = await userService.findOrCreateFromFirebaseUser(firebaseUser);
    const second = await userService.findOrCreateFromFirebaseUser(firebaseUser);

    expect(second._id.toString()).toBe(first._id.toString());
    expect(await UserModel.countDocuments({ firebaseUid: firebaseUser.uid })).toBe(1);
  });

  it("falls back to the email prefix when Google does not provide a display name", async () => {
    const user = await userService.findOrCreateFromFirebaseUser({
      uid: "firebase-uid-2",
      email: "no-name@example.com",
      name: null,
      picture: null,
    });

    expect(user.name).toBe("no-name");
  });

  it("rejects sign-in when the Google account has no email", async () => {
    await expect(
      userService.findOrCreateFromFirebaseUser({
        uid: "firebase-uid-3",
        email: null,
        name: "No Email",
        picture: null,
      }),
    ).rejects.toThrow();
  });
});

describe("userService.updateProfile", () => {
  it("persists profile changes", async () => {
    const user = await userService.findOrCreateFromFirebaseUser(firebaseUser);

    const updated = await userService.updateProfile(user._id.toString(), {
      phone: "11988887777",
      cpf: "52998224725",
    });

    expect(updated.phone).toBe("11988887777");
    expect(updated.cpf).toBe("52998224725");
  });

  it("throws when the user does not exist", async () => {
    await expect(
      userService.updateProfile("000000000000000000000000", { phone: "11988887777" }),
    ).rejects.toThrow();
  });
});
