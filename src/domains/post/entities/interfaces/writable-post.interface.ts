import { Title } from "../../value-object/title"
import { IReadablePost } from "./readable-post.interface"

export interface IWritablePost extends IReadablePost {
    title: Title
    description: string
}