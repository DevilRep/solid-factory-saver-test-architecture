interface IReadablePostOwnerRawData {
    id: number
    firstName: string
    lastName: string
}

export interface IReadablePostRawData {
    readonly title: string
    readonly description: string
    readonly owner: IReadablePostOwnerRawData
}

export interface IReadablePostRepository {
    getPostById(id: number): Promise<IReadablePostRawData>
}