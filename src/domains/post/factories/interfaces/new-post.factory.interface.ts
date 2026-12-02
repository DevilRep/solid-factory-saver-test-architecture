import { INewPost } from "../../entities/interfaces/new-post.interface"

export interface INewPostFactoryRawData {
    readonly title: string
    readonly description: string
    readonly ownerId: number
}

export interface INewPostFactory {
    createNewPost(data: INewPostFactoryRawData): Promise<INewPost>
}