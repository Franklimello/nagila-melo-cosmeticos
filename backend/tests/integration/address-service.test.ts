import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { Types } from "mongoose";

import { clearMemoryDb, connectMemoryDb, disconnectMemoryDb } from "../helpers/memory-db";
import { addressService } from "@/modules/addresses/address.service";

beforeAll(() => connectMemoryDb("addresses_test"), 60000);
afterEach(clearMemoryDb);
afterAll(disconnectMemoryDb);

const userA = new Types.ObjectId().toString();
const userB = new Types.ObjectId().toString();

const baseAddress = {
  zipCode: "01310100",
  street: "Avenida Paulista",
  number: "1000",
  neighborhood: "Bela Vista",
  city: "São Paulo",
  state: "SP",
};

describe("addressService", () => {
  it("makes the first address created for a user the default automatically", async () => {
    const address = await addressService.create(userA, baseAddress);

    expect(address.isDefault).toBe(true);
  });

  it("keeps only one default address per user", async () => {
    const first = await addressService.create(userA, baseAddress);
    const second = await addressService.create(userA, { ...baseAddress, number: "2000", isDefault: true });

    const list = await addressService.list(userA);
    const defaults = list.filter((address) => address.isDefault);

    expect(defaults).toHaveLength(1);
    expect(defaults[0]!._id.toString()).toBe(second._id.toString());
    expect(list.find((address) => address._id.toString() === first._id.toString())!.isDefault).toBe(
      false,
    );
  });

  it("never returns or mutates another user's address (ownership isolation)", async () => {
    const addressOfUserA = await addressService.create(userA, baseAddress);

    const listForUserB = await addressService.list(userB);
    expect(listForUserB).toHaveLength(0);

    await expect(
      addressService.update(addressOfUserA._id.toString(), userB, { number: "9999" }),
    ).rejects.toThrow();

    await expect(addressService.remove(addressOfUserA._id.toString(), userB)).rejects.toThrow();

    const stillOwnedByA = await addressService.list(userA);
    expect(stillOwnedByA[0]!.number).toBe("1000");
  });

  it("removes an address", async () => {
    const address = await addressService.create(userA, baseAddress);

    await addressService.remove(address._id.toString(), userA);

    expect(await addressService.list(userA)).toHaveLength(0);
  });
});
