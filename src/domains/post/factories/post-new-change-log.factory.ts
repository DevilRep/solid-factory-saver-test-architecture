import { PostNewChangeLog } from "../entities/post-new-change-log"
import { IPostNewChangeLog } from "../entities/interfaces/post-new-change-log.interface"
import { IPostNewChangeLogFactory } from "./interfaces/post-new-change-log.factory.interface"

export class PostNewChangeLogFactory implements IPostNewChangeLogFactory {
    createNewChangeLog(): Promise<IPostNewChangeLog> {
        return Promise.resolve(new PostNewChangeLog())
    }
}