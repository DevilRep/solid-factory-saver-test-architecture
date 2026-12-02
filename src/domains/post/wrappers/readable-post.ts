import { IOwnerWithData } from "../entities/interfaces/owner-with-data.interface"
import { IReadablePost } from "../entities/interfaces/readable-post.interface"
import { Title } from "../value-object/title"

export class ReadablePost implements IReadablePost {
    constructor(
        protected readonly post: IReadablePost
    ) { }

    get id(): number {
        return this.post.id;
    }

    get title(): Title {
        return this.post.title;
    }

    get description(): string {
        return this.post.description;
    }

    get owner(): IOwnerWithData {
        return this.post.owner;
    }
}