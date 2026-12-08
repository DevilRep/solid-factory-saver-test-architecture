export interface IPostReadableChangeLogRepositoryRawData {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value
}

export interface IPostReadableChangeLogRepository {
    getPostChangeLogs(postId: number): Promise<IPostReadableChangeLogRepositoryRawData[]>
}