import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RedisModule } from './redis/redis.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModule } from './posts/posts.module';
import * as dotenv from 'dotenv';
dotenv.config()
@Module({
  imports: [RedisModule,
      TypeOrmModule.forRoot({
        type: 'postgres',
        host: '127.0.0.1',
        port: 5432,
        username: 'postgres',
        password: process.env.DB_PASSWORD,
        database: 'cache_pr',
        autoLoadEntities: true,
        synchronize: true
      }),
      PostsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
