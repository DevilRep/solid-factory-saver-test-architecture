import { IPostNewChangeLog } from "./interfaces/post-new-change-log.interface"

export class PostNewChangeLog implements IPostNewChangeLog {
    readonly createdAt: Date
    readonly data: Map<string, Map<'old' | 'new', string>> // field -> old -> value, new -> value

    constructor() {
        this.createdAt = new Date()
        this.data = new Map()
    }
}