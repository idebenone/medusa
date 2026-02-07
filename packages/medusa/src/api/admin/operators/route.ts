import { createOperatorAccountWorkflow } from "@medusajs/core-flows"
import {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { HttpTypes, IAuthModuleService } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  MedusaError,
  Modules,
  remoteQueryObjectFromString,
} from "@medusajs/framework/utils"
import { refetchOperator } from "./helpers"

// List operators
export const GET = async (
  req: AuthenticatedMedusaRequest<HttpTypes.AdminOperatorListParams>,
  res: MedusaResponse<HttpTypes.AdminOperatorListResponse>
) => {
  const remoteQuery = req.scope.resolve(ContainerRegistrationKeys.REMOTE_QUERY)

  const query = remoteQueryObjectFromString({
    entryPoint: "operator",
    variables: {
      filters: req.filterableFields,
      ...req.queryConfig.pagination,
    },
    fields: req.queryConfig.fields,
  })

  const { rows: operators, metadata } = await remoteQuery(query)
  res.status(200).json({
    operators,
    count: metadata.count,
    offset: metadata.skip,
    limit: metadata.take,
  })
}

// Create operator with auth
export const POST = async (
  req: AuthenticatedMedusaRequest<HttpTypes.AdminCreateOperator>,
  res: MedusaResponse<HttpTypes.AdminOperatorResponse>
) => {
  const { email, password, ...operatorData } = req.validatedBody

  // Step 1: Register auth identity with emailpass provider
  const authService: IAuthModuleService = req.scope.resolve(Modules.AUTH)

  const authResult = await authService.register("emailpass", {
    body: { email, password },
  })

  if (!authResult.success) {
    throw new MedusaError(
      MedusaError.Types.INVALID_DATA,
      authResult.error || "Failed to create auth identity"
    )
  }

  // Step 2: Create operator and link to auth identity
  const { result: operator } = await createOperatorAccountWorkflow(
    req.scope
  ).run({
    input: {
      authIdentityId: authResult.authIdentity!.id,
      operatorData: {
        email,
        ...operatorData,
        dob: operatorData.dob ? new Date(operatorData.dob) : undefined,
      },
    },
  })

  // Step 3: Refetch with requested fields
  const refetchedOperator = await refetchOperator(
    operator.id,
    req.scope,
    req.queryConfig.fields
  )

  res.status(201).json({ operator: refetchedOperator })
}
