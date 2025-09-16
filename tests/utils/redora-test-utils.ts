import { Redora } from "../../src/redora";

export class RedoraTestUtils {
  public redora: Redora;

  async beforeAll() {
    this.redora = Redora.init({
      db: 12,
      host: "127.0.0.1",
      port: 6379,
    });
  }

  async afterEach() {
    await this.redora.getClient().flushdb();
  }

  async afterAll() {
    await this.redora.close();
  }
}
