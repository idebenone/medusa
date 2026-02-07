import type { IOperatorModuleService } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { StepResponse, createStep } from "@medusajs/framework/workflows-sdk"

/**
 * The IDs of the operators to delete.
 */
export type DeleteOperatorsStepInput = string[]

export const deleteOperatorsStepId = "delete-operators-step"
/**
 * This step deletes one or more operators.
 */
export const deleteOperatorsStep = createStep(
  deleteOperatorsStepId,
  async (input: DeleteOperatorsStepInput, { container }) => {
    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)

    await service.softDeleteOperators(input)

    return new StepResponse(void 0, input)
  },
  async (prevOperatorIds, { container }) => {
    if (!prevOperatorIds?.length) {
      return
    }

    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)

    await service.restoreOperators(prevOperatorIds)
  }
)
