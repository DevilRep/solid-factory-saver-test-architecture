import { IWritablePost } from "../entities/interfaces/writable-post.interface"
import { IUpdatePostSaver } from "../savers/interfaces/update-post.saver.interface"
import { IEditablePost, IEditablePostRawData } from "./interfaces/editable-post.interface"
import { ReadablePost } from "./readable-post"

export class EditablePost extends ReadablePost implements IEditablePost {
    constructor(
        readonly post: IWritablePost,
        protected readonly saver: IUpdatePostSaver
    ) {
        super(post)
    }

    async change({ title, description }: IEditablePostRawData): Promise<void> {
        this.post.description = description
        this.post.title = title

        await this.saver.updatePost({
            id: this.post.id,
            title: this.post.title.value,
            description: this.post.description
        })
    }
}