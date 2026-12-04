import { Inject, Injectable } from "@nestjs/common"

import type { INewPostSaver, IOwnerDataRepository, IOwnerFactory } from "@domain/post"
import { NewPostFactory } from "@domain/post"

@Injectable()
export class NewPostInjectableFactory extends NewPostFactory {
    constructor(
        @Inject('IOwnerFactory')
        ownerFactory: IOwnerFactory,

        @Inject('INewPostSaver')
        saver: INewPostSaver,

        @Inject('IOwnerDataRepository')
        ownerRepository: IOwnerDataRepository
    ) {
        super(ownerFactory, saver, ownerRepository)
    }
}