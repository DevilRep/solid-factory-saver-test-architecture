import { Inject, Injectable } from "@nestjs/common"

import type { IOwnerFactory, IReadablePostRepository, IUpdatePostSaver } from "@domain/post"
import { EditablePostFactory } from "@domain/post"

/**
 * @deprecated
 */
@Injectable()
export class EditablePostInjectableFactory extends EditablePostFactory {
    constructor(
        @Inject('IOwnerFactory')
        ownerFactory: IOwnerFactory,

        @Inject('IReadablePostRepository')
        repository: IReadablePostRepository,

        @Inject('IUpdatePostSaver')
        saver: IUpdatePostSaver
    ) {
        super(ownerFactory, repository, saver)
    }
}