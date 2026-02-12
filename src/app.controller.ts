import { RedisService } from './redis/redis.service';
import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
              private readonly redisService: RedisService
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('redis-test')
  async redisTest(){
    
    const value = await this.redisService.get('test-key')

    if(!value){
      await this.redisService.set('test-key','hello ogabek',5);
      return {value: 'SET AGAIN'}
    }

    return {value}
  }

}
