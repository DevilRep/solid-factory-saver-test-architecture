import { Module } from '@nestjs/common'

import { PostWithChangeLogInjectableRepository } from './dependencies/post-with-change-log.injectable.repository'

const repo = new PostWithChangeLogInjectableRepository()

@Module({
    providers: [{
        provide: 'PostMemoryInjectableRepository',
        useValue: repo
    }],
    exports: [{
        provide: 'PostMemoryInjectableRepository',
        useValue: repo
    }],
})
export class PostRepositoryModule { }
