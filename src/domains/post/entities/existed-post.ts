import { Title } from "../value-object/title"
import { IOwnerWithData } from "./interfaces/owner-with-data.interface"
import { IReadablePost } from "./interfaces/readable-post.interface"
import { IWritablePost, writableSymbol } from "./interfaces/writable-post.interface"

export class ExistedPost implements IReadablePost, IWritablePost {
    declare readonly [writableSymbol]: typeof writableSymbol

    constructor(
        public readonly id: number,
        public title: Title,
        public description: string,
        public readonly owner: IOwnerWithData
    ) { }
}