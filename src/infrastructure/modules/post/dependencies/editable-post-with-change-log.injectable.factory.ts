import { Inject, Injectable } from "@nestjs/common"

import type { IOwnerFactory, IReadablePostRepository, IUpdatePostSaver, IPostNewChangeLogFactory } from "@domain/post"
import { EditablePostWithChangeLogFactory } from "@domain/post"

@Injectable()
export class EditablePostWithChangeLogInjectableFactory extends EditablePostWithChangeLogFactory {
    constructor(
        @Inject('IOwnerFactory')
        ownerFactory: IOwnerFactory,

        @Inject('IPostNewChangeLogFactory')
        changeLogFactory: IPostNewChangeLogFactory,

        @Inject('IReadablePostRepository')
        repository: IReadablePostRepository,

        @Inject('IUpdatePostSaver')
        saver: IUpdatePostSaver
    ) {
        super(ownerFactory, changeLogFactory, repository, saver)
    }
}