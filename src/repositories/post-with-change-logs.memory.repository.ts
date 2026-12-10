import { IUpdatePostChangeLogSaverRawData, IUpdatePostSaverRawData } from "@domain/post"

import { PostMemoryRepository } from "./post.memory.repository"

export class PostWithChangeLogsMemoryRepository extends PostMemoryRepository {
    protected readonly changeLogs: Map<string, IUpdatePostChangeLogSaverRawData[]> = new Map()

    async updatePost({ id, title, description, changeLog }: IUpdatePostSaverRawData): Promise<void> {
        const post = this.posts.get(id)
        if (!post) {
            throw new Error(`Post with id ${id} not found`)
        }

        post.title = title
        post.description = description

        if (changeLog?.data.size) {
            this.changeLogs.get(id.toString())?.push(changeLog)
        }
    }
}