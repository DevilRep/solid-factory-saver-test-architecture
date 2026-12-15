import { IUpdatePostSaver } from "../savers/interfaces/update-post.saver.interface"
import { Title } from "../value-object/title"
import { IEditablePost, IEditablePostRawData } from "./interfaces/editable-post.interface"
import { IWritablePostWithChangeLog } from "./interfaces/writable-post-with-change-log.interface"
import { ReadablePost } from "./readable-post"

export class EditablePostWithChangeLog extends ReadablePost implements IEditablePost {
    constructor(
        protected readonly post: IWritablePostWithChangeLog,
        protected readonly saver: IUpdatePostSaver
    ) {
        super(post)
    }

    async change({ title, description }: IEditablePostRawData): Promise<void> {
        this.post.title = new Title(title)
        this.post.description = description

        this.saver.updatePost({
            id: this.post.id,
            title: this.post.title.value,
            description: this.post.description,
            changeLog: this.post.changeLog.data.size ? {
                createdAt: this.post.changeLog.createdAt,
                data: this.post.changeLog.data
            } : undefined
        })
    }
}