import { IPaginatableCollection } from "@domain/post/entities/interfaces/paginatable-collection.interface"
import { IPostReadableChangeLogDetails } from "../../entities/interfaces/post-readable-change-log-details.interface"

export interface IPostReadableChangeLogsFactory {
    createPaginatableCollectionForPostsChangeLogs(postId: number, recordsPerPage: number, page: number):
        Promise<IPaginatableCollection<IPostReadableChangeLogDetails>>
}