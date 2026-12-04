import { FullName } from "../../value-object/full-name"

export interface IOwnerWithData {
    readonly id: number
    readonly fullName: FullName
}