export interface IUpdatePostSaverRawData {
    readonly id: number
    readonly title: string
    readonly description: string
}

export interface IUpdatePostSaver {
    updatePost(rawData: IUpdatePostSaverRawData): Promise<void>
}