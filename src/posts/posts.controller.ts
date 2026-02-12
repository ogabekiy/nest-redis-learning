import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import { PostsService } from './posts.service';
import { Response } from 'express';
@Controller('posts')
export class PostsController {
    constructor(private postService: PostsService){}

    @Post()
    create(@Body() body){
        return this.postService.create(body)
    }

    @Get()
    async getAll(@Res() res: Response){

        const result = await this.postService.findAll()
        res.setHeader('X-Cache',result.cache)
        return res.json(result.data)
    }

}
