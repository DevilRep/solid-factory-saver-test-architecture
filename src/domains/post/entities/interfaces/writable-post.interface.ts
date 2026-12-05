import { Title } from "../../value-object/title"
import { IReadablePost } from "./readable-post.interface"

export declare const writableSymbol: unique symbol

export interface IWritablePost extends IReadablePost {
    readonly [writableSymbol]: typeof writableSymbol

    title: Title
    description: string
}