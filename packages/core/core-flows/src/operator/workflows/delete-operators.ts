import { Modules, OperatorWorkflowEvents } from "@medusajs/framework/utils"
import {
  WorkflowData,
  createWorkflow,
  parallelize,
  transform,
} from "@medusajs/framework/workflows-sdk"
import { emitEventStep, removeRemoteLinkStep } from "../../common"
import { deleteOperatorsStep } from "../steps"

export type DeleteOperatorsWorkflowInput = {
  ids: string[]
}

export const deleteOperatorsWorkflowId = "delete-operators"
/**
 * This workflow deletes one or more operators. If you use this workflow directly,
 * you must also remove the association to the auth identity using the
 * {@link setAuthAppMetadataStep}.
 *
 * @example
 * const { result } = await deleteOperatorsWorkflow(container)
 * .run({
 *   input: {
 *     ids: ["op_123"]
 *   }
 * })
 *
 * @summary
 *
 * Delete one or more operators.
 */
export const deleteOperatorsWorkflow = createWorkflow(
  deleteOperatorsWorkflowId,
  (
    input: WorkflowData<DeleteOperatorsWorkflowInput>
  ): WorkflowData<void> => {
    deleteOperatorsStep(input.ids)

    const operatorIdEvents = transform({ input }, ({ input }) => {
      return input.ids?.map((id) => {
        return { id }
      })
    })

    parallelize(
      removeRemoteLinkStep({
        [Modules.OPERATOR]: {
          operator_id: input.ids,
        },
      }),
      emitEventStep({
        eventName: OperatorWorkflowEvents.DELETED,
        data: operatorIdEvents,
      })
    )
  }
)
