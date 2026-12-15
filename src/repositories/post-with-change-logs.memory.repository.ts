import {
    IPostReadableChangeLogRepository,
    IPostReadableChangeLogRepositoryRawPaginatedData,
    IUpdatePostChangeLogSaverRawData,
    IUpdatePostSaverRawData
} from "@domain/post"

import { PostMemoryRepository } from "./post.memory.repository"

export class PostWithChangeLogsMemoryRepository extends PostMemoryRepository implements IPostReadableChangeLogRepository {
    protected readonly changeLogs: Map<string, IUpdatePostChangeLogSaverRawData[]> = new Map()

    async updatePost({ id, title, description, changeLog }: IUpdatePostSaverRawData): Promise<void> {
        const post = this.posts.get(id)
        if (!post) {
            throw new Error(`Post with id ${id} not found`)
        }

        post.title = title
        post.description = description

        if (changeLog?.data.size) {
            if (!this.changeLogs.get(id.toString())) {
                this.changeLogs.set(id.toString(), [])
            }
            this.changeLogs.get(id.toString())?.push(changeLog)
        }
    }

    getPostChangeLogs(postId: number, recordsPerPage: number, page: number): Promise<IPostReadableChangeLogRepositoryRawPaginatedData> {
        return Promise.resolve({
            items: this.changeLogs
                .get(postId.toString())?.slice((page - 1) * recordsPerPage, page * recordsPerPage) || [],
            total: this.changeLogs.get(postId.toString())?.length || 0
        })
    }
}