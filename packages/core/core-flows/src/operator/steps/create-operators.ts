import type {
  CreateOperatorDTO,
  IOperatorModuleService,
} from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { StepResponse, createStep } from "@medusajs/framework/workflows-sdk"

export const createOperatorsStepId = "create-operators-step"
/**
 * This step creates one or more operators. To allow these operators to log in,
 * you must attach an auth identity to each operator using the {@link setAuthAppMetadataStep}.
 *
 * @example
 * const data = createOperatorsStep([
 *   {
 *     email: "operator@example.com",
 *     first_name: "John",
 *     last_name: "Doe",
 *   }
 * ])
 */
export const createOperatorsStep = createStep(
  createOperatorsStepId,
  async (input: CreateOperatorDTO[], { container }) => {
    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)
    const operators = await service.createOperators(input)
    return new StepResponse(operators)
  },
  async (createdOperators, { container }) => {
    if (!createdOperators?.length) {
      return
    }
    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)
    await service.deleteOperators(createdOperators.map((operator) => operator.id))
  }
)
