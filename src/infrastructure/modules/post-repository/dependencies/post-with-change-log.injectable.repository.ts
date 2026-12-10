import { Injectable } from "@nestjs/common"

import { PostWithChangeLogsMemoryRepository } from "@repository/post-with-change-logs.memory.repository"

@Injectable()
export class PostWithChangeLogInjectableRepository extends PostWithChangeLogsMemoryRepository { }