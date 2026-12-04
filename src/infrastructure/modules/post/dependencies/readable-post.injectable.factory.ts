import { Inject, Injectable } from "@nestjs/common"

import type { IOwnerFactory, IReadablePostRepository } from "@domain/post"
import { ReadablePostFactory } from "@domain/post"

@Injectable()
export class ReadablePostInjectableFactory extends ReadablePostFactory {
    constructor(
        @Inject('IReadablePostRepository')
        repository: IReadablePostRepository,

        @Inject('IOwnerFactory')
        ownerFactory: IOwnerFactory
    ) {
        super(repository, ownerFactory)
    }
}