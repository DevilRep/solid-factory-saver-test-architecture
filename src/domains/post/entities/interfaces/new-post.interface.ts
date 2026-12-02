import { Title } from "../../value-object/title"
import { IOwnerWithData } from "./owner-with-data.interface"
import { IReadablePost } from "./readable-post.interface"

export interface INewPost {
    readonly title: Title
    readonly description: string
    readonly owner: IOwnerWithData

    save(): Promise<IReadablePost>
}