interface IReadablePostOwnerRawData {
    readonly id: number
    readonly firstName: string
    readonly lastName: string
}

export interface IReadablePostRawData {
    readonly title: string
    readonly description: string
    readonly owner: IReadablePostOwnerRawData
}

export interface IReadablePostRepository {
    getPostById(id: number): Promise<IReadablePostRawData>
}