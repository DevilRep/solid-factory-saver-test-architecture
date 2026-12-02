import { FullName } from "../../value-object/full-name"
import { IOwnerWithData } from "../../entities/interfaces/owner-with-data.interface"

export interface IOwnerFactory {
    createOwner(id: number, fullName: FullName): Promise<IOwnerWithData>
}