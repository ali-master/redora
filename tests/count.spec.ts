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
});

describe("Count", () => {
  it("should return number of persisted entities", async () => {
    expect(await utils.redora.count(User)).toEqual(4);
  });
});
