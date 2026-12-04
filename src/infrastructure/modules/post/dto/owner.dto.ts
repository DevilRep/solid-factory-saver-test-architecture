export class OwnerDto {
    constructor(
        readonly id: number,
        readonly firstName: string,
        readonly lastName?: string
    ) { }
}