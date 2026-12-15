import { IPostReadableChangeLogDetails } from "@domain/post"

export class PostChangeLogDto {
    readonly createdAt: Date
    readonly data: Record<string, Record<'old' | 'new', string>> // field -> old -> value, new -> value

    constructor(
        { createdAt, data }: IPostReadableChangeLogDetails
    ) {
        this.createdAt = createdAt

        this.data = {}
        const firstMapIterator = data[Symbol.iterator]()

        for (const firstIteratorData of firstMapIterator) {
            const [fieldName, values] = firstIteratorData
            const secondMapIterator = values[Symbol.iterator]()

            this.data[fieldName] = {
                old: '',
                new: ''
            }
            for (const secondIteratorData of secondMapIterator) {
                const [type, value] = secondIteratorData
                this.data[fieldName][type] = value
            }
        }
        const r = 1
    }
}