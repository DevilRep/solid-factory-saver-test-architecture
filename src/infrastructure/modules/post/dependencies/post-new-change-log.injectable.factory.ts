import { Injectable } from "@nestjs/common"

import { PostNewChangeLogFactory } from "@domain/post"

@Injectable()
export class PostNewChangeLogInjectableFactory extends PostNewChangeLogFactory { }