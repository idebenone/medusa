import type { CreateOperatorDTO, OperatorDTO } from "@medusajs/framework/types"
import { OperatorWorkflowEvents } from "@medusajs/framework/utils"
import {
  WorkflowData,
  WorkflowResponse,
  createWorkflow,
  transform,
} from "@medusajs/framework/workflows-sdk"
import { emitEventStep } from "../../common/steps/emit-event"
import { createOperatorsStep } from "../steps"

export type CreateOperatorsWorkflowInput = {
  operators: CreateOperatorDTO[]
}

export const createOperatorsWorkflowId = "create-operators-workflow"
/**
 * This workflow creates one or more operators.
 *
 * You can attach an auth identity to each operator to allow the operator to log in using the
 * {@link setAuthAppMetadataStep}.
 *
 * @example
 * const { result } = await createOperatorsWorkflow(container)
 * .run({
 *   input: {
 *     operators: [{
 *       email: "operator@example.com",
 *       first_name: "John",
 *       last_name: "Doe",
 *     }]
 *   }
 * })
 *
 * @summary
 *
 * Create one or more operators.
 */
export const createOperatorsWorkflow = createWorkflow(
  createOperatorsWorkflowId,
  (
    input: WorkflowData<CreateOperatorsWorkflowInput>
  ): WorkflowResponse<OperatorDTO[]> => {
    const createdOperators = createOperatorsStep(input.operators)

    const operatorIdEvents = transform(
      { createdOperators },
      ({ createdOperators }) => {
        return createdOperators.map((v) => {
          return { id: v.id }
        })
      }
    )

    emitEventStep({
      eventName: OperatorWorkflowEvents.CREATED,
      data: operatorIdEvents,
    })

    return new WorkflowResponse(createdOperators)
  }
)
