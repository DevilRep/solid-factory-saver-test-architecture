import { Controller, Inject } from '@nestjs/common'

import type {
    IEditablePostFactory,
    INewPostFactory,
    INewPostSaver,
    IReadablePostFactory,
    IReadablePostRepository,
    IUpdatePostSaver
} from '@domain/post'

@Controller('post')
export class PostController {
    constructor(
        @Inject('IReadablePostRepository')
        private readonly postRepository: IReadablePostRepository,
        @Inject('INewPostSaver')
        private readonly newPostSaver: INewPostSaver,
        @Inject('IUpdatePostSaver')
        private readonly updatePostSaver: IUpdatePostSaver,

        @Inject('IReadablePostFactory')
        private readonly readablePostFactory: IReadablePostFactory,
        @Inject('INewPostFactory')
        private readonly newPostFactory: INewPostFactory,
        @Inject('IEditablePostFactory')
        private readonly editablePostFactory: IEditablePostFactory,
    ) { }
}
