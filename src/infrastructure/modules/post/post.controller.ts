import { Body, Controller, Get, Inject, Param, Post, Put } from '@nestjs/common'

import type {
    IAuthorizedUser,
    IEditablePostFactory,
    INewPostFactory,
    IReadablePostFactory,
} from '@domain/post'

import { PostDto } from './dto/post.dto'
import { NewPostRawDataDto } from './dto/new-post-raw-data.dto'
import { CurrentUser } from '@nestjs/authentication'
import { EditablePostRawDataDto } from './dto/editable-post-raw-data.dto'

@Controller('post')
export class PostController {
    constructor(
        @Inject('IReadablePostFactory')
        private readonly readablePostFactory: IReadablePostFactory,
        @Inject('INewPostFactory')
        private readonly newPostFactory: INewPostFactory,
        @Inject('IEditablePostFactory')
        private readonly editablePostFactory: IEditablePostFactory,
    ) { }

    @Get('/:id')
    async getPostById(
        @Param('id') id: string
    ): Promise<PostDto> {
        const post = await this.readablePostFactory.createReadablePost(+id)

        return new PostDto(post)
    }

    @Post('/')
    async createPost(
        @Body() { title, description }: NewPostRawDataDto,
        @CurrentUser() user: IAuthorizedUser
    ): Promise<PostDto> {
        const newPost = await this.newPostFactory.createNewPost({
            title,
            description,
            ownerId: user.id
        })

        const existedPost = await newPost.save()

        return new PostDto(existedPost)
    }

    @Put('/:id')
    async editPost(
        @Param('id') id: string,
        @Body() { title, description }: EditablePostRawDataDto,
        @CurrentUser() user: IAuthorizedUser
    ): Promise<PostDto> {
        const post = await this.editablePostFactory.createEditablePost(+id, user)

        await post.change({
            title,
            description
        })

        return new PostDto(post)
    }
}
