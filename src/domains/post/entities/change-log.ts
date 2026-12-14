import { IPostNewChangeLog } from "./interfaces/post-new-change-log.interface"
import { IPostReadableChangeLogDetails } from "./interfaces/post-readable-change-log-details.interface"

export class PostNewChangeLog implements IPostReadableChangeLogDetails, IPostNewChangeLog {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value

    constructor() {
        this.createdAt = new Date()
        this.data = new Map()
    }
}