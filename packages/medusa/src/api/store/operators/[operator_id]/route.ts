import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import {
  ContainerRegistrationKeys,
  MedusaError,
} from "@medusajs/framework/utils"

// Public operator profile response (excludes sensitive fields)
interface StoreOperatorResponse {
  operator: {
    id: string
    first_name: string | null
    last_name: string | null
    avatar_url: string | null
    location: string | null
    socials: {
      instagram?: string | null
      facebook?: string | null
    } | null
    metadata: Record<string, unknown> | null
  }
}

export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse<StoreOperatorResponse>
) => {
  const query = req.scope.resolve(ContainerRegistrationKeys.QUERY)
  const { operator_id } = req.params

  const { data: operators } = await query.graph({
    entity: "operator",
    fields: [
      "id",
      "first_name",
      "last_name",
      "avatar_url",
      "location",
      "socials",
      "metadata",
    ],
    filters: { id: operator_id },
  })

  const operator = operators[0]

  if (!operator) {
    throw new MedusaError(
      MedusaError.Types.NOT_FOUND,
      `Operator with id: ${operator_id} was not found`
    )
  }

  res.status(200).json({ operator })
}
