export interface IUpdatePostChangeLogSaverRawData {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value
}

export interface IUpdatePostSaverRawData {
    readonly id: number
    readonly title: string
    readonly description: string
    readonly changeLog?: IUpdatePostChangeLogSaverRawData
}

export interface IUpdatePostSaver {
    updatePost(rawData: IUpdatePostSaverRawData): Promise<void>
}