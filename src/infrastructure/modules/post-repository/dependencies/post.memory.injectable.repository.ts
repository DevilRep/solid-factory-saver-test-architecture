import { Injectable } from "@nestjs/common"

import { PostMemoryRepository } from "@repository/post.memory.repository"

@Injectable()
export class PostMemoryInjectableRepository extends PostMemoryRepository { }