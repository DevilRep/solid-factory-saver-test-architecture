import { IAuthorizedUser } from "../entities/interfaces/authorized-user.interface"
import { IReadablePost } from "../entities/interfaces/readable-post.interface"
import { ReadablePost } from "./readable-post"

/**
 * @deprecated
 */
export class ReadablePostAllowedToOwnerOnly extends ReadablePost implements IReadablePost {
    constructor(
        protected readonly post: IReadablePost,
        initiator: IAuthorizedUser,
    ) {
        super(post)

        if (post.owner.id !== initiator.id) {
            throw new Error('This action is not allowed.')
        }
    }
}