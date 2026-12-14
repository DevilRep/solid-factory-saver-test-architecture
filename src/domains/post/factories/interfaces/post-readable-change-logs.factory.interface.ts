import { IPostReadableChangeLogDetails } from "../../entities/interfaces/post-readable-change-log-details.interface"

export interface IPostReadableChangeLogsFactory {
    createPaginatableCollectionForPostsChangeLogs(postId: number, recordsPerPage: number, page: number): Promise<IPostReadableChangeLogDetails>
}