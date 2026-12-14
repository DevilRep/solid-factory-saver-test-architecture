import { IPostReadableChangeLogDetails } from "./interfaces/post-readable-change-log-details.interface"

export class PostExistedChangeLog implements IPostReadableChangeLogDetails {
    constructor(
        readonly createdAt: Date,
        readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value   
    ) { }
}