import { LoaderFunctionArgs } from "react-router-dom"
import { HttpTypes } from "@medusajs/framework/types"
import { sdk } from "../../../lib/client"
import { queryClient } from "../../../lib/query-client"
import { operatorsQueryKeys } from "../../../hooks/api/operators"

const operatorDetailQuery = (id: string) => ({
  queryKey: operatorsQueryKeys.detail(id),
  queryFn: async () =>
    sdk.client.fetch<HttpTypes.AdminOperatorResponse>(`/admin/operators/${id}`),
})

export const operatorLoader = async ({ params }: LoaderFunctionArgs) => {
  const id = params.id
  const query = operatorDetailQuery(id!)
  return queryClient.ensureQueryData(query)
}
