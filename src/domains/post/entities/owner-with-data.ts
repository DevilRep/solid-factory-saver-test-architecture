import { FullName } from "../value-object/full-name"
import { IOwnerWithData } from "./interfaces/owner-with-data.interface"

export class OwnerWithData implements IOwnerWithData {
    constructor(
        public readonly id: number,
        public readonly fullName: FullName
    ) { }
}