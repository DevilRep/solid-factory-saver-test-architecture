import { PositiveNumber } from "./positive-number"

export class NaturalNumber extends PositiveNumber {
    constructor(anyNumber: number) {
        super(anyNumber)

        if (anyNumber < 1) {
            throw new Error('Unsupported value for a natural number!')
        }
    }
}