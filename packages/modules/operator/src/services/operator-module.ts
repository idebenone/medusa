import {
  Context,
  DAL,
  InferEntityType,
  InternalModuleDeclaration,
  ModulesSdkTypes,
  OperatorTypes,
} from "@medusajs/framework/types"
import {
  EmitEvents,
  InjectManager,
  MedusaContext,
  MedusaService,
} from "@medusajs/framework/utils"

import { Operator } from "@models"

type InjectedDependencies = {
  baseRepository: DAL.RepositoryService
  operatorService: ModulesSdkTypes.IMedusaInternalService<any>
}

export default class OperatorModuleService
  extends MedusaService<{
    Operator: {
      dto: OperatorTypes.OperatorDTO
    }
  }>({ Operator })
  implements OperatorTypes.IOperatorModuleService
{
  protected baseRepository_: DAL.RepositoryService

  protected readonly operatorService_: ModulesSdkTypes.IMedusaInternalService<
    InferEntityType<typeof Operator>
  >

  constructor(
    { operatorService, baseRepository }: InjectedDependencies,
    protected readonly moduleDeclaration: InternalModuleDeclaration
  ) {
    // @ts-ignore
    super(...arguments)

    this.baseRepository_ = baseRepository
    this.operatorService_ = operatorService
  }

  // @ts-expect-error
  createOperators(
    data: OperatorTypes.CreateOperatorDTO[],
    sharedContext?: Context
  ): Promise<OperatorTypes.OperatorDTO[]>
  // @ts-expect-error
  createOperators(
    data: OperatorTypes.CreateOperatorDTO,
    sharedContext?: Context
  ): Promise<OperatorTypes.OperatorDTO>

  @InjectManager()
  @EmitEvents()
  // @ts-expect-error
  async createOperators(
    data: OperatorTypes.CreateOperatorDTO[] | OperatorTypes.CreateOperatorDTO,
    @MedusaContext() sharedContext: Context = {}
  ): Promise<OperatorTypes.OperatorDTO | OperatorTypes.OperatorDTO[]> {
    const input = Array.isArray(data) ? data : [data]

    const operators = await this.operatorService_.create(input, sharedContext)

    const serializedOperators = await this.baseRepository_.serialize<
      OperatorTypes.OperatorDTO[] | OperatorTypes.OperatorDTO
    >(operators)

    return Array.isArray(data) ? serializedOperators : serializedOperators[0]
  }

  // @ts-expect-error
  updateOperators(
    data: OperatorTypes.UpdateOperatorDTO[],
    sharedContext?: Context
  ): Promise<OperatorTypes.OperatorDTO[]>
  // @ts-expect-error
  updateOperators(
    data: OperatorTypes.UpdateOperatorDTO,
    sharedContext?: Context
  ): Promise<OperatorTypes.OperatorDTO>

  @InjectManager()
  @EmitEvents()
  // @ts-expect-error
  async updateOperators(
    data: OperatorTypes.UpdateOperatorDTO | OperatorTypes.UpdateOperatorDTO[],
    @MedusaContext() sharedContext: Context = {}
  ): Promise<OperatorTypes.OperatorDTO | OperatorTypes.OperatorDTO[]> {
    const input = Array.isArray(data) ? data : [data]

    const updatedOperators = await this.operatorService_.update(
      input,
      sharedContext
    )

    const serializedOperators = await this.baseRepository_.serialize<
      OperatorTypes.OperatorDTO[]
    >(updatedOperators)

    return Array.isArray(data) ? serializedOperators : serializedOperators[0]
  }
}
