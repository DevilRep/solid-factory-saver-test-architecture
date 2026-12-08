import { IPostNewChangeLog } from "../../entities/interfaces/post-new-change-log.interface"
import { IWritablePost } from "../../entities/interfaces/writable-post.interface"

export interface IWritablePostWithChangeLog extends IWritablePost {
    readonly changeLog: IPostNewChangeLog
}