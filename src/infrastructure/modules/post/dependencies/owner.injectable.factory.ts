import { Injectable } from "@nestjs/common"

import { OwnerFactory } from "@domain/post"

@Injectable()
export class OwnerInjectableFactory extends OwnerFactory { }