import { Module } from '@nestjs/common'

import { PostRepositoryModule } from '../post-repository/post-repository.module'
import { PostController } from './post.controller'
import { ReadablePostInjectableFactory } from './dependencies/readable-post.injectable.factory'
import { OwnerInjectableFactory } from './dependencies/owner.injectable.factory'
import { NewPostInjectableFactory } from './dependencies/new-post.injectable.factory'
import { PostNewChangeLogInjectableFactory } from './dependencies/post-new-change-log.injectable.factory'
import { EditablePostWithChangeLogInjectableFactory } from './dependencies/editable-post-with-change-log.injectable.factory'
import { PostReadableChangeLogsInjectableFactory } from './dependencies/post-readable-change-logs.injectable.factory'

@Module({
    imports: [PostRepositoryModule],
    controllers: [PostController],
    providers: [
        {
            provide: 'IReadablePostFactory',
            useClass: ReadablePostInjectableFactory
        },
        {
            provide: 'IOwnerFactory',
            useClass: OwnerInjectableFactory
        },
        {
            provide: 'INewPostFactory',
            useClass: NewPostInjectableFactory
        },
        {
            provide: 'IEditablePostFactory',
            useClass: EditablePostWithChangeLogInjectableFactory
        },
        {
            provide: 'IPostNewChangeLogFactory',
            useClass: PostNewChangeLogInjectableFactory
        },
        {
            provide: 'IPostReadableChangeLogsFactory',
            useClass: PostReadableChangeLogsInjectableFactory
        },

        {
            provide: 'IReadablePostRepository',
            useExisting: 'PostMemoryInjectableRepository'
        },
        {
            provide: 'INewPostSaver',
            useExisting: 'PostMemoryInjectableRepository'
        },
        {
            provide: 'IUpdatePostSaver',
            useExisting: 'PostMemoryInjectableRepository'
        },
        {
            provide: 'IOwnerDataRepository',
            useExisting: 'PostMemoryInjectableRepository'
        },
        {
            provide: 'IPostReadableChangeLogRepository',
            useExisting: 'PostMemoryInjectableRepository'
        }
    ],
})
export class PostModule { }
