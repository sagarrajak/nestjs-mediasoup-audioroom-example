import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
    private redisClient: Redis;
    private readonly logger = new Logger(RedisService.name);

    onModuleInit() {
        this.redisClient = new Redis({
            host: 'localhost', // or 'redis' if running inside docker network, but usually localhost for local dev
            port: 6379,
        });

        this.redisClient.on('connect', () => {
            this.logger.log('Connected to Redis');
        });

        this.redisClient.on('error', (err) => {
            this.logger.error('Redis connection error', err);
        });
    }

    onModuleDestroy() {
        this.redisClient.disconnect();
    }

    async setTestHash(key: string, field: string, value: string) {
        await this.redisClient.hset(key, field, value);
        this.logger.log(`Set hash ${key} ${field} ${value}`);
    }

    async getTestHash(key: string, field: string): Promise<string | null> {
        const value = await this.redisClient.hget(key, field);
        this.logger.log(`Get hash ${key} ${field}: ${value}`);
        return value;
    }
}
