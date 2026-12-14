import { NaturalNumber } from "../value-object/natural-number"
import { PositiveNumber } from "../value-object/positive-number"
import { IPaginatableCollection } from "./interfaces/paginatable-collection.interface"

export class PaginatableCollection<T> implements IPaginatableCollection<T> {
    constructor(
        readonly items: T[],
        readonly itemsPerPage: PositiveNumber,
        readonly currentPage: NaturalNumber,
        readonly totalItems: PositiveNumber
    ) { }

    get totalPages(): PositiveNumber {
        return new PositiveNumber(Math.floor(this.totalItems.value / this.itemsPerPage.value))
    }
}