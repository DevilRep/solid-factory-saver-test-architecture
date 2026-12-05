import { ExistedPost } from "../entities/existed-post"
import { IAuthorizedUser } from "../entities/interfaces/authorized-user.interface"
import { IReadablePostRepository } from "../repositories/interfaces/readable-post.repository.interface"
import { IUpdatePostSaver } from "../savers/interfaces/update-post.saver.interface"
import { FullName } from "../value-object/full-name"
import { Title } from "../value-object/title"
import { EditablePost } from "../wrappers/editable-post"
import { IEditablePost } from "../wrappers/interfaces/editable-post.interface"
import { ReadablePostAllowedToOwnerOnly } from "../wrappers/readable-post-allowed-to-owner-only"
import { IEditablePostFactory } from "./interfaces/editable-post.factory.interface"
import { IOwnerFactory } from "./interfaces/owner.factory.interface"

/**
 * @deprecated
 */
export class EditablePostFactory implements IEditablePostFactory {
    constructor(
        private readonly ownerFactory: IOwnerFactory,
        private readonly repository: IReadablePostRepository,
        private readonly saver: IUpdatePostSaver
    ) { }

    async createEditablePost(id: number, initiator: IAuthorizedUser): Promise<IEditablePost> {
        const { title, description, owner } = await this.repository.getPostById(id)

        const post = new ExistedPost(
            id,
            new Title(title),
            description,
            await this.ownerFactory.createOwner(
                owner.id,
                new FullName(owner.firstName, owner.lastName)
            )
        )

        return new EditablePost(
            //new ReadablePostAllowedToOwnerOnly(post, initiator),
            post,
            this.saver
        )
    }
}