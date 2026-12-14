import { NaturalNumber } from "../../value-object/natural-number"
import { PositiveNumber } from "../../value-object/positive-number"

export interface IPaginatableCollection<T> {
    readonly items: T[]

    readonly itemsPerPage: PositiveNumber
    readonly currentPage: NaturalNumber
    readonly totalPages: PositiveNumber
}