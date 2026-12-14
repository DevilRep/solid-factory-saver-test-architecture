export class PositiveNumber {
    readonly value: number

    constructor(anyNumber: number) {
        if (anyNumber < 0) {
            throw new Error('Unsupported value for a positive number!')
        }

        this.value = anyNumber
    }
}