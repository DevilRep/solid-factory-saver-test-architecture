import { IEditablePost } from "../../wrappers/interfaces/editable-post.interface"

export interface IEditablePostFactory {
    createEditablePost(id: number): Promise<IEditablePost>
}