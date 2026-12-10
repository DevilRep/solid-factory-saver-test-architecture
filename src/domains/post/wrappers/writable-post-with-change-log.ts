import { IPostNewChangeLog } from "../entities/interfaces/post-new-change-log.interface"
import { IWritablePost, writableSymbol } from "../entities/interfaces/writable-post.interface"
import { Title } from "../value-object/title"
import { IWritablePostWithChangeLog } from "./interfaces/writable-post-with-change-log.interface"
import { ReadablePost } from "./readable-post"

export class WritablePostWithChangeLog extends ReadablePost implements IWritablePostWithChangeLog {
    declare readonly [writableSymbol]: typeof writableSymbol

    constructor(
        protected readonly post: IWritablePost,
        public readonly changeLog: IPostNewChangeLog
    ) {
        super(post)
    }

    // have to duplicate these methods 
    get title(): Title {
        return this.post.title;
    }

    get description(): string {
        return this.post.description;
    }

    set title(newTitle: Title) {
        if (this.title.isDifferent(newTitle)) {
            const newLogRecord = new Map()
            newLogRecord.set('old', this.title.value)
            newLogRecord.set('new', newTitle.value)

            this.changeLog.data.set('title', newLogRecord)
        }

        this.post.title = newTitle
    }

    set description(value: string) {
        if (this.description !== value) {
            const newLogRecord = new Map()
            newLogRecord.set('old', this.description)
            newLogRecord.set('new', value)

            this.changeLog.data.set('description', newLogRecord)
        }

        this.post.description = value
    }
}   