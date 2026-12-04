import { Module } from '@nestjs/common'

import { PostMemoryInjectableRepository } from './dependencies/post.memory.injectable.repository'

const repo = new PostMemoryInjectableRepository()

@Module({
    providers: [PostMemoryInjectableRepository],
    exports: [{
        provide: PostMemoryInjectableRepository,
        useValue: repo
    }],
})
export class PostRepositoryModule { }
