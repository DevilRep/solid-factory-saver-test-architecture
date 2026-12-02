import { Title } from "../../value-object/title"
import { IReadablePost } from "../../entities/interfaces/readable-post.interface"

export interface IEditablePostRawData {
    readonly title: Title
    readonly description: string
}

export interface IEditablePost extends IReadablePost {
    change(data: IEditablePostRawData): Promise<void>
}