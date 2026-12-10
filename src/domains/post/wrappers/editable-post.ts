import { IWritablePost } from "../entities/interfaces/writable-post.interface"
import { IUpdatePostSaver } from "../savers/interfaces/update-post.saver.interface"
import { Title } from "../value-object/title"
import { IEditablePost, IEditablePostRawData } from "./interfaces/editable-post.interface"
import { ReadablePost } from "./readable-post"

/**
 * @deprecated
 */
export class EditablePost extends ReadablePost implements IEditablePost {
    constructor(
        protected readonly post: IWritablePost,
        protected readonly saver: IUpdatePostSaver
    ) {
        super(post)
    }

    async change({ title, description }: IEditablePostRawData): Promise<void> {
        this.post.description = description
        this.post.title = new Title(title)

        await this.saver.updatePost({
            id: this.id,
            title: this.title.value,
            description: this.description
        })
    }
}