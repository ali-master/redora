import Redis from "ioredis";
import type { Client } from "./client";
import type { ClientOptions } from "./client.options";

export class RedisClient implements Client {
  private readonly client: Redis;

  constructor(options: ClientOptions) {
    this.client = new Redis(options);
  }

  async closeConnection(): Promise<void> {
    await this.client.quit();
  }

  async flushdb(): Promise<void> {
    await this.client.flushdb();
  }

  async hgetall(key: string): Promise<Record<string, string>> {
    return this.client.hgetall(key);
  }

  async smembers(key: string): Promise<string[]> {
    return this.client.smembers(key);
  }

  async hdel(key: string, field: string): Promise<void> {
    await this.client.hdel(key, field);
  }

  async srem(key: string, member: string): Promise<void> {
    await this.client.srem(key, member);
  }

  async zrem(key: string, member: string): Promise<void> {
    await this.client.zrem(key, member);
  }

  async set(key: string, value: string): Promise<void> {
    await this.client.set(key, value);
  }

  async zadd(key: string, score: string, member: string): Promise<void> {
    await this.client.zadd(key, score, member);
  }

  async sadd(key: string, member: string): Promise<void> {
    await this.client.sadd(key, member);
  }

  async hmset(key: string, values: Record<string, string>): Promise<void> {
    await this.client.hmset(key, values);
  }

  async rpush(key: string, element: string): Promise<void> {
    await this.client.rpush(key, element);
  }

  async llen(key: string): Promise<number> {
    return this.client.llen(key);
  }

  async sscan(
    key: string,
    cursor: number,
    pattern: string,
  ): Promise<{ cursor: number; data: string[] }> {
    const [nextCursor, data] = await this.client.sscan(key, cursor, "MATCH", pattern);
    return {
      cursor: parseInt(nextCursor, 10),
      data,
    };
  }

  async sinter(...keys: string[]): Promise<string[]> {
    return this.client.sinter(...keys);
  }

  async sunion(keys: string[]): Promise<string[]> {
    return this.client.sunion(...keys);
  }

  async zrangebyscore(
    key: string,
    min: string,
    max: string,
    offset: number,
    count: number,
  ): Promise<string[]> {
    return this.client.zrangebyscore(key, min, max, "LIMIT", offset, count);
  }

  async zrange(key: string, start: number, stop: number): Promise<string[]> {
    return this.client.zrange(key, start, stop);
  }

  async zrevrange(key: string, start: number, stop: number): Promise<string[]> {
    return this.client.zrevrange(key, start, stop);
  }

  async lrange(key: string, start: number, stop: number): Promise<string[]> {
    return this.client.lrange(key, start, stop);
  }

  async lrem(key: string, count: number, element: string): Promise<void> {
    await this.client.lrem(key, count, element);
  }

  async del(...keys: string[]): Promise<void> {
    await this.client.del(...keys);
  }

  async get(key: string): Promise<string | null> {
    return this.client.get(key);
  }

  async hmget(key: string, fields: string[]): Promise<(string | null)[]> {
    return this.client.hmget(key, ...fields);
  }

  async eval(script: string, keys: string[], values: any[]): Promise<any> {
    return this.client.eval(script, keys.length, ...keys, ...values);
  }
}
