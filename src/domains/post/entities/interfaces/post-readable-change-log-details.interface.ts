export interface IPostReadableChangeLogDetails {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value
}