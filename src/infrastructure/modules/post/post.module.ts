import { Module } from '@nestjs/common'

import { PostRepositoryModule } from '../post-repository/post-repository.module'
import { PostController } from './post.controller'
import { PostMemoryInjectableRepository } from '../post-repository/dependencies/post.memory.injectable.repository'
import { ReadablePostInjectableFactory } from './dependencies/readable-post.injectable.factory'
import { OwnerInjectableFactory } from './dependencies/owner.injectable.factory'
import { NewPostInjectableFactory } from './dependencies/new-post.injectable.factory'
import { EditablePostForOwnerOnlyInjectableFactory } from './dependencies/editable-post-for-owner-only.injectable.factory'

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
            useClass: EditablePostForOwnerOnlyInjectableFactory
        },

        {
            provide: 'IReadablePostRepository',
            useExisting: PostMemoryInjectableRepository
        },
        {
            provide: 'INewPostSaver',
            useExisting: PostMemoryInjectableRepository
        },
        {
            provide: 'IUpdatePostSaver',
            useExisting: PostMemoryInjectableRepository
        },
        {
            provide: 'IOwnerDataRepository',
            useExisting: PostMemoryInjectableRepository
        }
    ],
})
export class PostModule { }
