import { IAuthorizedUser } from "../../entities/interfaces/authorized-user.interface"
import { IEditablePost } from "../../wrappers/interfaces/editable-post.interface"

export interface IEditablePostFactory {
    createEditablePost(id: number, initiator: IAuthorizedUser): Promise<IEditablePost>
}