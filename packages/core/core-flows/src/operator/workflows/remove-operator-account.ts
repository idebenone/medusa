import {
  WorkflowData,
  WorkflowResponse,
  createWorkflow,
  transform,
  when,
} from "@medusajs/framework/workflows-sdk"
import { setAuthAppMetadataStep } from "../../auth"
import { useRemoteQueryStep } from "../../common"
import { deleteOperatorsWorkflow } from "./delete-operators"

/**
 * The data to remove an operator account.
 */
export type RemoveOperatorAccountWorkflowInput = {
  /**
   * The ID of the operator to remove.
   */
  operatorId: string
}

export const removeOperatorAccountWorkflowId = "remove-operator-account"
/**
 * This workflow deletes an operator and removes the association to its auth identity.
 *
 * @example
 * const { result } = await removeOperatorAccountWorkflow(container)
 * .run({
 *   input: {
 *     operatorId: "op_123"
 *   }
 * })
 *
 * @summary
 *
 * Delete an operator and remove the association to its auth identity.
 */
export const removeOperatorAccountWorkflow = createWorkflow(
  removeOperatorAccountWorkflowId,
  (
    input: WorkflowData<RemoveOperatorAccountWorkflowInput>
  ): WorkflowResponse<string> => {
    deleteOperatorsWorkflow.runAsStep({
      input: {
        ids: [input.operatorId],
      },
    })

    const authIdentities = useRemoteQueryStep({
      entry_point: "auth_identity",
      fields: ["id"],
      variables: {
        filters: {
          app_metadata: {
            operator_id: input.operatorId,
          },
        },
      },
    })

    const authIdentity = transform(
      { authIdentities, input },
      ({ authIdentities }) => {
        return authIdentities[0]
      }
    )

    when({ authIdentity }, ({ authIdentity }) => {
      return !!authIdentity
    }).then(() => {
      setAuthAppMetadataStep({
        authIdentityId: authIdentity.id,
        actorType: "operator",
        value: null,
      })
    })

    return new WorkflowResponse(input.operatorId)
  }
)
