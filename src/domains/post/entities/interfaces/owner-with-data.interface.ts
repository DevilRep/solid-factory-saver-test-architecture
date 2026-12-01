import { FullName } from "../../value-object/full-name"
import { IOwner } from "./onwer.interface"

export interface IOwnerWithData extends IOwner {
    readonly fullName: FullName
}