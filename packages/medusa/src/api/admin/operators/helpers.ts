import { MedusaContainer } from "@medusajs/framework/types"
import {
  ContainerRegistrationKeys,
  remoteQueryObjectFromString,
} from "@medusajs/framework/utils"

export const refetchOperator = async (
  operatorId: string,
  scope: MedusaContainer,
  fields: string[]
) => {
  const remoteQuery = scope.resolve(ContainerRegistrationKeys.REMOTE_QUERY)
  const queryObject = remoteQueryObjectFromString({
    entryPoint: "operator",
    variables: {
      filters: { id: operatorId },
    },
    fields: fields,
  })

  const operators = await remoteQuery(queryObject)
  return operators[0]
}
