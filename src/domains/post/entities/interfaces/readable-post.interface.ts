import { Title } from "../../value-object/title"
import { IOwnerWithData } from "./owner-with-data.interface"

export interface IReadablePost {
    readonly id: number
    readonly title: Title
    readonly description: string
    readonly owner: IOwnerWithData
}