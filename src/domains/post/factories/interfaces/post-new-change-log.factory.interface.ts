import { IPostNewChangeLog } from "../../entities/interfaces/post-new-change-log.interface"

export interface IPostNewChangeLogFactory {
    createNewChangeLog(): Promise<IPostNewChangeLog>
}