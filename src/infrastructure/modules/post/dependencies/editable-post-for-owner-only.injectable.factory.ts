import { Inject, Injectable } from "@nestjs/common"

import type { IOwnerFactory, IReadablePostRepository, IUpdatePostSaver } from "@domain/post"
import { EditablePostForOwnerOnlyFactory } from "@domain/post"

/**
 * @deprecated
 */
@Injectable()
export class EditablePostForOwnerOnlyInjectableFactory extends EditablePostForOwnerOnlyFactory {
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