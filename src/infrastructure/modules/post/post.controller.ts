import { Body, Controller, Get, Inject, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common'
import { CurrentUser } from '@nestjs/authentication'

import type {
    IAuthorizedUser,
    IEditablePostFactory,
    INewPostFactory,
    IPostReadableChangeLogsFactory,
    IReadablePostFactory,
} from '@domain/post'

import { PostDto } from './dto/post.dto'
import { NewPostRawDataDto } from './dto/new-post-raw-data.dto'
import { EditablePostRawDataDto } from './dto/editable-post-raw-data.dto'
import { PostChangeLogDto } from './dto/post-change-log.dto'
import { PaginatableCollectionDto } from './dto/paginatable-collection.dto'

@Controller('post')
export class PostController {
    constructor(
        @Inject('IReadablePostFactory')
        private readonly readablePostFactory: IReadablePostFactory,

        @Inject('INewPostFactory')
        private readonly newPostFactory: INewPostFactory,

        @Inject('IEditablePostFactory')
        private readonly editablePostFactory: IEditablePostFactory,

        @Inject('IPostReadableChangeLogsFactory')
        private readonly postReadableChangeLogsFactory: IPostReadableChangeLogsFactory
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

    @Get('/:id/change-logs')
    async getPostChangeLogs(
        @Param('id', ParseIntPipe) postId: number,
        @Query('recordsPerPage', ParseIntPipe) recordsPerPage: number,
        @Query('page', ParseIntPipe) page: number
    ): Promise<PaginatableCollectionDto<PostChangeLogDto>> {
        const {
            items,
            itemsPerPage,
            currentPage,
            totalPages
        } = await this.postReadableChangeLogsFactory.createPaginatableCollectionForPostsChangeLogs(
            +postId,
            +recordsPerPage,
            +page
        )

        return new PaginatableCollectionDto(
            items.map(item => new PostChangeLogDto(item)),
            itemsPerPage,
            currentPage,
            totalPages
        )
    }
}
