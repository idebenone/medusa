import type {
  IOperatorModuleService,
  UpdateOperatorDTO,
} from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { StepResponse, createStep } from "@medusajs/framework/workflows-sdk"

export const updateOperatorsStepId = "update-operators-step"
/**
 * This step updates one or more operators.
 *
 * @example
 * const data = updateOperatorsStep([
 *   {
 *     id: "op_123",
 *     last_name: "Doe",
 *   }
 * ])
 */
export const updateOperatorsStep = createStep(
  updateOperatorsStepId,
  async (input: UpdateOperatorDTO[], { container }) => {
    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)

    if (!input.length) {
      return new StepResponse([], [])
    }

    const originalOperators = await service.listOperators({
      id: input.map((u) => u.id),
    })

    const operators = await service.updateOperators(input)
    return new StepResponse(operators, originalOperators)
  },
  async (originalOperators, { container }) => {
    if (!originalOperators?.length) {
      return
    }

    const service: IOperatorModuleService = container.resolve(Modules.OPERATOR)

    await service.updateOperators(
      originalOperators.map((o) => ({
        id: o.id,
        first_name: o.first_name,
        last_name: o.last_name,
        avatar_url: o.avatar_url,
        metadata: o.metadata,
        age: o.age,
        phone: o.phone,
        socials: o.socials,
        gender: o.gender,
        dob: o.dob,
        location: o.location,
      }))
    )
  }
)
