import { IAuthorizedUser } from "../entities/interfaces/authorized-user.interface"
import { IWritablePost, writableSymbol } from "../entities/interfaces/writable-post.interface"
import { Title } from "../value-object/title"
import { ReadablePost } from "./readable-post"

export class WritablePostAllowedToOwnerOnly extends ReadablePost implements IWritablePost {
    declare readonly [writableSymbol]: typeof writableSymbol

    constructor(
        protected readonly post: IWritablePost,
        initiator: IAuthorizedUser
    ) {
        super(post)

        if (post.owner.id !== initiator.id) {
            throw new Error('This action is not allowed.')
        }
    }

    set title(value: Title) {
        this.post.title = value
    }

    set description(value: string) {
        this.post.description = value
    }
}