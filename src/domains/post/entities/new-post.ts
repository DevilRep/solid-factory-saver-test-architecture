import { INewPostSaver } from "../savers/interfaces/new-post.saver.intreface"
import { Title } from "../value-object/title"
import { ExistedPost } from "./existed-post"
import { INewPost } from "./interfaces/new-post.interface"
import { IOwnerWithData } from "./interfaces/owner-with-data.interface";
import { IReadablePost } from "./interfaces/readable-post.interface"

export class NewPost implements INewPost {
    constructor(
        public readonly title: Title,
        public readonly description: string,
        public readonly owner: IOwnerWithData,

        protected readonly saver: INewPostSaver
    ) { }

    async save(): Promise<IReadablePost> {
        const { id, title, description } = await this.saver.saveNewPost({
            title: this.title.value,
            description: this.description,
            ownerId: this.owner.id
        })

        return new ExistedPost(id, new Title(title), description, this.owner)
    }
}
