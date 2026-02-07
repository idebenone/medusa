import type { OperatorDTO, UpdateOperatorDTO } from "@medusajs/framework/types"
import { OperatorWorkflowEvents } from "@medusajs/framework/utils"
import {
  WorkflowData,
  WorkflowResponse,
  createWorkflow,
  transform,
} from "@medusajs/framework/workflows-sdk"
import { emitEventStep } from "../../common/steps/emit-event"
import { updateOperatorsStep } from "../steps"

export type UpdateOperatorsWorkflowInput = {
  updates: UpdateOperatorDTO[]
}

export const updateOperatorsWorkflowId = "update-operators-workflow"
/**
 * This workflow updates one or more operators.
 *
 * @example
 * const { result } = await updateOperatorsWorkflow(container)
 * .run({
 *   input: {
 *     updates: [
 *       {
 *         id: "op_123",
 *         first_name: "John"
 *       }
 *     ]
 *   }
 * })
 *
 * @summary
 *
 * Update one or more operators.
 */
export const updateOperatorsWorkflow = createWorkflow(
  updateOperatorsWorkflowId,
  (
    input: WorkflowData<UpdateOperatorsWorkflowInput>
  ): WorkflowResponse<OperatorDTO[]> => {
    const updatedOperators = updateOperatorsStep(input.updates)

    const operatorIdEvents = transform(
      { updatedOperators },
      ({ updatedOperators }) => {
        const arr = Array.isArray(updatedOperators)
          ? updatedOperators
          : [updatedOperators]

        return arr?.map((operator) => {
          return { id: operator.id }
        })
      }
    )

    emitEventStep({
      eventName: OperatorWorkflowEvents.UPDATED,
      data: operatorIdEvents,
    })

    return new WorkflowResponse(updatedOperators)
  }
)
