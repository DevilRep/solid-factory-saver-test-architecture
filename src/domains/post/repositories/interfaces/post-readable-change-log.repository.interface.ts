export interface IPostReadableChangeLogRepositoryRawData {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value
}

export interface IPostReadableChangeLogRepositoryRawPaginatedData {
    readonly items: IPostReadableChangeLogRepositoryRawData[]
    readonly total: number
}

export interface IPostReadableChangeLogRepository {
    getPostChangeLogs(postId: number, recordsPerPage: number, page: number): Promise<IPostReadableChangeLogRepositoryRawPaginatedData>
}