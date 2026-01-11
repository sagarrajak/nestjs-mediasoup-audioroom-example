import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { RedisService } from './redis/redis.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly redisService: RedisService,
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('test-redis')
  async testRedis() {
    await this.redisService.setTestHash('test_key', 'test_field', 'Hello Redis!');
    return await this.redisService.getTestHash('test_key', 'test_field');
  }
}
