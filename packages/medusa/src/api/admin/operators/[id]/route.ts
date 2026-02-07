import {
  removeOperatorAccountWorkflow,
  updateOperatorsWorkflow,
} from "@medusajs/core-flows"
import {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { HttpTypes, UpdateOperatorDTO } from "@medusajs/framework/types"

import {
  ContainerRegistrationKeys,
  MedusaError,
  remoteQueryObjectFromString,
} from "@medusajs/framework/utils"
import { refetchOperator } from "../helpers"

// Get operator
export const GET = async (
  req: AuthenticatedMedusaRequest<HttpTypes.AdminOperatorParams>,
  res: MedusaResponse<HttpTypes.AdminOperatorResponse>
) => {
  const remoteQuery = req.scope.resolve(ContainerRegistrationKeys.REMOTE_QUERY)
  const { id } = req.params

  const query = remoteQueryObjectFromString({
    entryPoint: "operator",
    variables: { id },
    fields: req.queryConfig.fields,
  })

  const [operator] = await remoteQuery(query)
  if (!operator) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Operator with id: ${id} was not found`
    )
  }

  res.status(200).json({ operator })
}

// Update operator
export const POST = async (
  req: AuthenticatedMedusaRequest<
    HttpTypes.AdminUpdateOperator,
    HttpTypes.AdminOperatorParams
  >,
  res: MedusaResponse<HttpTypes.AdminOperatorResponse>
) => {
  const workflow = updateOperatorsWorkflow(req.scope)

  const { dob, ...restBody } = req.validatedBody
  const input = {
    updates: [
      {
        id: req.params.id,
        ...restBody,
        dob: dob ? new Date(dob) : dob,
      } as UpdateOperatorDTO,
    ],
  }

  await workflow.run({ input })

  const operator = await refetchOperator(
    req.params.id,
    req.scope,
    req.queryConfig.fields
  )

  res.status(200).json({ operator })
}

// Delete operator
export const DELETE = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<HttpTypes.AdminOperatorDeleteResponse>
) => {
  const { id } = req.params

  const workflow = removeOperatorAccountWorkflow(req.scope)

  await workflow.run({
    input: { operatorId: id },
  })

  res.status(200).json({
    id,
    object: "operator",
    deleted: true,
  })
}
