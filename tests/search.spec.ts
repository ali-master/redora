import { describe, it, expect, beforeEach, afterEach, beforeAll, afterAll } from "vitest";
import { RedoraTestUtils } from "./utils/redora-test-utils";
import { users } from "./fixtures/users";
import { User } from "./entities/user.entity";

let utils: RedoraTestUtils;

beforeAll(async () => {
  utils = new RedoraTestUtils();
  await utils.beforeAll();
});

afterEach(async () => {
  await utils.afterEach();
});

afterAll(async () => {
  await utils.afterAll();
});

beforeEach(async () => {
  await utils.redora.save(users[0]);
  await utils.redora.save(users[1]);
  await utils.redora.save(users[2]);
  await utils.redora.save(users[3]);
  await utils.redora.save(users[4]);
});

describe("Search", () => {
  it("should return filtered persisted entities", async () => {
    expect(
      (
        await utils.redora.search(
          User,
          {
            key: "name",
            value: "j",
          },
          3,
        )
      ).sort((a, b) => a.id.localeCompare(b.id)),
    ).toEqual([users[0], users[3], users[2]].sort((a, b) => a.id.localeCompare(b.id)));
  });
});
