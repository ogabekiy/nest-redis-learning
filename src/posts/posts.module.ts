import { Module,MiddlewareConsumer,NestModule,RequestMethod } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { RedisModule } from 'src/redis/redis.module';
import { RateLimitMiddleware } from 'src/rate-limit/rate-limit.middleware';

@Module({
  imports: [TypeOrmModule.forFeature([Post]),RedisModule],
  providers: [PostsService],
  controllers: [PostsController]
})
export class PostsModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RateLimitMiddleware)
      .forRoutes({path: 'posts',method: RequestMethod.GET})
  }
}
