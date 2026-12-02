export interface IOnwerRepositoryRawData {
    id: number
    firstName: string
    lastName: string
}

export interface IOwnerDataRepository {
    getOwnerDataById(id: number): Promise<IOnwerRepositoryRawData>
}