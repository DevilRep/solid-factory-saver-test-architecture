import { INewPost } from "../entities/interfaces/new-post.interface"
import { NewPost } from "../entities/new-post"
import { IOwnerDataRepository } from "../repositories/interfaces/owner-data.repository.interface"
import { INewPostSaver } from "../savers/interfaces/new-post.saver.intreface"
import { FullName } from "../value-object/full-name"
import { Title } from "../value-object/title"
import { INewPostFactory, INewPostFactoryRawData } from "./interfaces/new-post.factory.interface"
import { IOwnerFactory } from "./interfaces/owner.factory.interface"

export class NewPostFactory implements INewPostFactory {
    constructor(
        protected readonly ownerFactory: IOwnerFactory,
        protected readonly saver: INewPostSaver,
        private readonly ownerRepository: IOwnerDataRepository
    ) { }

    async createNewPost({ title, description, ownerId }: INewPostFactoryRawData): Promise<INewPost> {
        const { firstName, lastName } = await this.ownerRepository.getOwnerDataById(ownerId)

        return new NewPost(
            new Title(title),
            description,
            await this.ownerFactory.createOwner(ownerId, new FullName(firstName, lastName)),
            this.saver
        )
    }
}