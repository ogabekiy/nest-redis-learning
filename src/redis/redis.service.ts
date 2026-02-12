import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private client: Redis;
  private publisher: Redis;
  private subscriber: Redis;

  constructor() {
    this.client = new Redis({host: '127.0.0.1', port: 6379,db: 0})
    this.publisher = new Redis({host: '127.0.0.1', port: 6379,db: 0})
    this.subscriber = new Redis({host: '127.0.0.1', port: 6379,db: 0})

    this.subscriber.subscribe('post-created')
    this.subscriber.on('message',(channel, message) => {
        console.log(`📩 Event received from ${channel}: `,message)
    })

    this.client.on('connect', () => {
      console.log('Redis connected 🚀');
    });

    this.client.on('error', (err) => {
      console.error('Redis error ❌', err);
    });
  }

  async set(key: string, value: string, ttl?: number) {
    if (ttl) {
      await this.client.set(key, value, 'EX', ttl);
    } else {
      await this.client.set(key, value);
    }
  }

  async publish(channel: string,message: string){
    await this.publisher.publish(channel,message)
  }

  async get(key: string) {
    return this.client.get(key);
  }

  async incr(key: string) {
  return this.client.incr(key);
}

async expire(key: string, seconds: number) {
  return this.client.expire(key, seconds);
}


  async del(key: string) {
    return this.client.del(key);
  }

  async onModuleDestroy() {
    await this.client.quit();
  }
}
