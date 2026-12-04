import { Title } from "../value-object/title"
import { IOwnerWithData } from "./interfaces/owner-with-data.interface"
import { IReadablePost } from "./interfaces/readable-post.interface"
import { IWritablePost } from "./interfaces/writable-post.interface"

export class ExistedPost implements IReadablePost, IWritablePost {
    constructor(
        public readonly id: number,
        public title: Title,
        public description: string,
        public readonly owner: IOwnerWithData
    ) { }
}