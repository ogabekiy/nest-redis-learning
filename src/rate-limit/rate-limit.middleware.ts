import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
    constructor(private redisService: RedisService){}

  async use(req: Request, res: Response, next: NextFunction) {

    const ip = req.ip
    const key = `rate:${ip}`
    console.log('ip',ip)
    const count =  await this.redisService.incr(key)

    if(count === 1){
        await this.redisService.expire(key,60)
    }

    if(count > 5){
      throw new HttpException(
        `Too many request`, HttpStatus.TOO_MANY_REQUESTS
      )
    }

    next();
  }
}
