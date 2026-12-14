import { IPaginatableCollection } from "../entities/interfaces/paginatable-collection.interface"
import { IPostReadableChangeLogDetails } from "../entities/interfaces/post-readable-change-log-details.interface"
import { PaginatableCollection } from "../entities/paginatable-collection"
import { IPostReadableChangeLogRepository } from "../repositories/interfaces/post-readable-change-log.repository.interface"
import { IPostReadableChangeLogsFactory } from "./interfaces/post-readable-change-logs.factory.interface"
import { PostExistedChangeLog } from "../entities/post-existed-change-log"
import { PositiveNumber } from "../value-object/positive-number"
import { NaturalNumber } from "../value-object/natural-number"

export class PostReadableChangeLogsFactory implements IPostReadableChangeLogsFactory {
    constructor(
        private readonly repository: IPostReadableChangeLogRepository
    ) { }

    async createPaginatableCollectionForPostsChangeLogs(postId: number, recordsPerPage: number, page: number):
        Promise<IPaginatableCollection<IPostReadableChangeLogDetails>> {
        const { items, total } = await this.repository.getPostChangeLogs(postId, recordsPerPage, page)

        return new PaginatableCollection<IPostReadableChangeLogDetails>(
            items.map(({ createdAt, data }) => new PostExistedChangeLog(createdAt, data)),
            new PositiveNumber(recordsPerPage),
            new NaturalNumber(page),
            new PositiveNumber(total)
        )
    }
}