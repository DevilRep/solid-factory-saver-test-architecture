import { Inject, Injectable } from "@nestjs/common"

import type { IPostReadableChangeLogRepository } from "@domain/post"
import { PostReadableChangeLogsFactory } from "@domain/post"

@Injectable()
export class PostReadableChangeLogsInjectableFactory extends PostReadableChangeLogsFactory {
    constructor(
        @Inject('IPostReadableChangeLogRepository')
        repository: IPostReadableChangeLogRepository
    ) {
        super(repository)
    }
}