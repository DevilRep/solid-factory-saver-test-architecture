export interface INewPostSaverRawData {
    readonly title: string
    readonly description: string
    readonly ownerId: number
}

export interface INewPostSaverResult {
    readonly id: number
    readonly title: string
    readonly description: string
    readonly ownerId: number
}

export interface INewPostSaver {
    saveNewPost(rawData: INewPostSaverRawData): Promise<INewPostSaverResult>
}