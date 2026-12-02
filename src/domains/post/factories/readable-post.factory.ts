import { ExistedPost } from "../entities/existed-post"
import { IReadablePost } from "../entities/interfaces/readable-post.interface"
import { IReadablePostRepository } from "../repositories/interfaces/readable-post.repository.interface"
import { FullName } from "../value-object/full-name"
import { Title } from "../value-object/title"
import { IOwnerFactory } from "./interfaces/owner.factory.interface"
import { IReadablePostFactory } from "./interfaces/readable-post.factory.interface"

export class ReadablePostFactory implements IReadablePostFactory {
    constructor(
        private readonly repository: IReadablePostRepository,
        private readonly ownerFactory: IOwnerFactory
    ) { }

    async createReadablePost(id: number): Promise<IReadablePost> {
        const { title, description, owner } = await this.repository.getPostById(id)

        return new ExistedPost(
            id,
            new Title(title),
            description,
            await this.ownerFactory.createOwner(owner.id, new FullName(owner.firstName, owner.lastName))
        )
    }
}