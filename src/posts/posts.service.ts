import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { Repository } from 'typeorm';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class PostsService {
    constructor(@InjectRepository(Post) private postRepo: Repository<Post>,
    private redisService: RedisService
    ){}


    async create(data : Partial<Post>){

        const post = await this.postRepo.save(data)

        await this.redisService.del('posts:all')

        await this.redisService.publish(
            'post-created',JSON.stringify(post)
        )
        
        return post
    }


    async findAll(){

        const cacheKey = 'posts:all'

        const cached = await this.redisService.get(cacheKey)

        if(cached){
            console.log('CACHE HIT');
            return {
                data: JSON.parse(cached),
                cache: 'HIT'
            }
        }

        const posts = await this.postRepo.find()
        console.log('Saving to Redis...');
        await this.redisService.set(
            cacheKey,
            JSON.stringify(posts),
            10
        )

        return {data: posts,cache: 'MISS'}
    }
}
