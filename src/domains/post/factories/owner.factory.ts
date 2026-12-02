import { IOwnerWithData } from "../entities/interfaces/owner-with-data.interface"
import { OwnerWithData } from "../entities/owner-with-data"
import { FullName } from "../value-object/full-name"
import { IOwnerFactory } from "./interfaces/owner.factory.interface"

export class OwnerFactory implements IOwnerFactory {
    createOwner(id: number, fullName: FullName): Promise<IOwnerWithData> {
        return Promise.resolve(new OwnerWithData(id, fullName))
    }
}