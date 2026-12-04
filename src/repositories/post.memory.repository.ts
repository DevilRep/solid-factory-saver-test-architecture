import {
    IReadablePostRawData,
    IReadablePostRepository,
    IOnwerRepositoryRawData,
    IOwnerDataRepository,
    INewPostSaver,
    INewPostSaverRawData,
    INewPostSaverResult,
    IUpdatePostSaver,
    IUpdatePostSaverRawData
} from "@domain/post"

interface IPostData {
    readonly id: number
    title: string
    description: string
    readonly ownerId: number
}

interface IPostOwnerData {
    readonly id: number
    readonly firstName: string
    readonly lastName: string
}

export class PostMemoryRepository implements
    IReadablePostRepository,
    IOwnerDataRepository,
    INewPostSaver,
    IUpdatePostSaver {
    readonly posts: Map<number, IPostData>
    readonly owners: Map<number, IPostOwnerData>

    constructor() {
        this.posts = new Map()
        this.owners = new Map()

        this.owners
            .set(1, {
                id: 1,
                firstName: "User",
                lastName: "One",
            })
            .set(2, {
                id: 2,
                firstName: "User",
                lastName: "Two",
            })
            .set(3, {
                id: 3,
                firstName: "User",
                lastName: "Three",
            })

    }

    async getPostById(id: number): Promise<IReadablePostRawData> {
        const post = this.posts.get(id)
        if (!post) {
            throw new Error(`Post with id ${id} not found`)
        }

        const owner = await this.getOwnerDataById(post.ownerId)

        return {
            title: post.title,
            description: post.description,
            owner: {
                id: owner.id,
                firstName: owner.firstName,
                lastName: owner.lastName
            }
        }
    }

    getOwnerDataById(id: number): Promise<IOnwerRepositoryRawData> {
        const owner = this.owners.get(id)
        if (!owner) {
            throw new Error(`Owner with id ${id} not found`)
        }

        return Promise.resolve({
            id: owner.id,
            firstName: owner.firstName,
            lastName: owner.lastName
        })
    }

    async saveNewPost({ title, description, ownerId }: INewPostSaverRawData): Promise<INewPostSaverResult> {
        const newId = this.posts.size + 1

        this.posts.set(newId, {
            id: newId,
            title,
            description,
            ownerId
        })

        return {
            id: newId,
            title,
            description,
            ownerId
        }
    }

    async updatePost({ id, title, description }: IUpdatePostSaverRawData): Promise<void> {
        const post = this.posts.get(id)
        if (!post) {
            throw new Error(`Post with id ${id} not found`)
        }

        post.title = title
        post.description = description
    }
}