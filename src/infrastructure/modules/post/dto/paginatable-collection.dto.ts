import { NaturalNumber, PositiveNumber } from "@domain/post"

export class PaginatableCollectionDto<T> {
    readonly items: T[]

    readonly itemsPerPage: number
    readonly currentPage: number
    readonly totalPages: number

    constructor(
        items: T[],
        itemsPerPage: NaturalNumber,
        currentPage: NaturalNumber,
        totalPages: PositiveNumber
    ) {
        this.items = items
        this.itemsPerPage = itemsPerPage.value
        this.currentPage = currentPage.value
        this.totalPages = totalPages.value
    }
} 