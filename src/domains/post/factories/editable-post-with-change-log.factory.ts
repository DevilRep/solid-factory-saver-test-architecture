import { ExistedPost } from "../entities/existed-post"
import { IAuthorizedUser } from "../entities/interfaces/authorized-user.interface"
import { IReadablePostRepository } from "../repositories/interfaces/readable-post.repository.interface"
import { IUpdatePostSaver } from "../savers/interfaces/update-post.saver.interface"
import { FullName } from "../value-object/full-name"
import { Title } from "../value-object/title"
import { EditablePostWithChangeLog } from "../wrappers/editable-post-with-change-log"
import { IEditablePost } from "../wrappers/interfaces/editable-post.interface"
import { WritablePostAllowedToOwnerOnly } from "../wrappers/writable-post-allowed-to-owner-only"
import { WritablePostWithChangeLog } from "../wrappers/writable-post-with-change-log"
import { IEditablePostFactory } from "./interfaces/editable-post.factory.interface"
import { IOwnerFactory } from "./interfaces/owner.factory.interface"
import { IPostNewChangeLogFactory } from "./interfaces/post-new-change-log.factory.interface"

export class EditablePostWithChangeLogFactory implements IEditablePostFactory {
    constructor(
        private readonly ownerFactory: IOwnerFactory,
        private readonly changeLogFactory: IPostNewChangeLogFactory,
        private readonly repository: IReadablePostRepository,
        private readonly saver: IUpdatePostSaver
    ) { }

    async createEditablePost(id: number, initiator: IAuthorizedUser): Promise<IEditablePost> {
        const { title, description, owner } = await this.repository.getPostById(id)

        const existedPost = new ExistedPost(
            id,
            new Title(title),
            description,
            await this.ownerFactory.createOwner(owner.id, new FullName(owner.firstName, owner.lastName))
        )

        const allowedToUpdatePost = new WritablePostAllowedToOwnerOnly(
            existedPost,
            initiator
        )

        const postWithChangeLog = new WritablePostWithChangeLog(
            allowedToUpdatePost,
            await this.changeLogFactory.createNewChangeLog(),
        )

        return new EditablePostWithChangeLog(
            postWithChangeLog,
            this.saver
        )
    }
}