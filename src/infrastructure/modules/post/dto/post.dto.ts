import { IReadablePost } from "@domain/post"

import { OwnerDto } from "./owner.dto"

export class PostDto {
    readonly id: number
    readonly title: string
    readonly description: string
    readonly owner: OwnerDto

    constructor({ id, title, description, owner }: IReadablePost) {
        this.id = id
        this.title = title.value
        this.description = description
        this.owner = new OwnerDto(
            owner.id,
            owner.fullName.firstName,
            owner.fullName.lastName
        )
    }
}