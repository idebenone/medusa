import type { CreateOperatorDTO, OperatorDTO } from "@medusajs/framework/types"
import {
  WorkflowData,
  WorkflowResponse,
  createWorkflow,
  transform,
} from "@medusajs/framework/workflows-sdk"
import { setAuthAppMetadataStep } from "../../auth"
import { createOperatorsWorkflow } from "./create-operators"

/**
 * The details of the operator account to create.
 */
export type CreateOperatorAccountWorkflowInput = {
  /**
   * The ID of the auth identity to attach the operator to.
   */
  authIdentityId: string
  /**
   * The details of the operator to create.
   */
  operatorData: CreateOperatorDTO
}

export const createOperatorAccountWorkflowId = "create-operator-account"
/**
 * This workflow creates an operator and attaches it to an auth identity.
 *
 * You can create an auth identity first using the authentication registration flow.
 *
 * @example
 * const { result } = await createOperatorAccountWorkflow(container)
 * .run({
 *   input: {
 *     authIdentityId: "au_123",
 *     operatorData: {
 *       email: "operator@example.com",
 *       first_name: "John",
 *       last_name: "Doe",
 *     }
 *   }
 * })
 *
 * @summary
 *
 * Create an operator account and attach an auth identity.
 */
export const createOperatorAccountWorkflow = createWorkflow(
  createOperatorAccountWorkflowId,
  (
    input: WorkflowData<CreateOperatorAccountWorkflowInput>
  ): WorkflowResponse<OperatorDTO> => {
    const operators = createOperatorsWorkflow.runAsStep({
      input: {
        operators: [input.operatorData],
      },
    })

    const operator = transform(operators, (operators: OperatorDTO[]) => operators[0])

    setAuthAppMetadataStep({
      authIdentityId: input.authIdentityId,
      actorType: "operator",
      value: operator.id,
    })
    return new WorkflowResponse(operator)
  }
)
