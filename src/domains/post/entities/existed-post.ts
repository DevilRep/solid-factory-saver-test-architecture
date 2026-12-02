import { Title } from "../value-object/title"
import { IOwnerWithData } from "./interfaces/owner-with-data.interface"
import { IReadablePost } from "./interfaces/readable-post.interface"

export class ExistedPost implements IReadablePost {
    constructor(
        public readonly id: number,
        public readonly title: Title,
        public readonly description: string,
        public readonly owner: IOwnerWithData
    ) { }
}