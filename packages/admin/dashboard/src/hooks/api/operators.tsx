import { HttpTypes } from "@medusajs/framework/types"
import {
  QueryKey,
  UseMutationOptions,
  UseQueryOptions,
  useMutation,
  useQuery,
} from "@tanstack/react-query"
import { sdk } from "../../lib/client"
import { queryClient } from "../../lib/query-client"
import { queryKeysFactory } from "../../lib/query-key-factory"
import { FetchError } from "@medusajs/js-sdk"

const OPERATORS_QUERY_KEY = "operators" as const
export const operatorsQueryKeys = queryKeysFactory(OPERATORS_QUERY_KEY)

export const useOperators = (
  query?: HttpTypes.AdminOperatorListParams,
  options?: Omit<
    UseQueryOptions<
      HttpTypes.AdminOperatorListResponse,
      FetchError,
      HttpTypes.AdminOperatorListResponse,
      QueryKey
    >,
    "queryFn" | "queryKey"
  >
) => {
  const { data, ...rest } = useQuery({
    queryFn: () => sdk.client.fetch<HttpTypes.AdminOperatorListResponse>("/admin/operators", {
      query: query as Record<string, any>,
    }),
    queryKey: operatorsQueryKeys.list(query),
    ...options,
  })

  return { ...data, ...rest }
}

export const useOperator = (
  id: string,
  query?: HttpTypes.AdminOperatorParams,
  options?: Omit<
    UseQueryOptions<
      HttpTypes.AdminOperatorResponse,
      FetchError,
      HttpTypes.AdminOperatorResponse,
      QueryKey
    >,
    "queryFn" | "queryKey"
  >
) => {
  const { data, ...rest } = useQuery({
    queryFn: () => sdk.client.fetch<HttpTypes.AdminOperatorResponse>(`/admin/operators/${id}`, {
      query: query as Record<string, any>,
    }),
    queryKey: operatorsQueryKeys.detail(id),
    ...options,
  })

  return { ...data, ...rest }
}

export const useCreateOperator = (
  options?: UseMutationOptions<
    HttpTypes.AdminOperatorResponse,
    FetchError,
    HttpTypes.AdminCreateOperator
  >
) => {
  return useMutation({
    mutationFn: (payload: HttpTypes.AdminCreateOperator) =>
      sdk.client.fetch<HttpTypes.AdminOperatorResponse>("/admin/operators", {
        method: "POST",
        body: payload,
      }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: operatorsQueryKeys.lists() })
      options?.onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

export const useUpdateOperator = (
  id: string,
  options?: UseMutationOptions<
    HttpTypes.AdminOperatorResponse,
    FetchError,
    HttpTypes.AdminUpdateOperator
  >
) => {
  return useMutation({
    mutationFn: (payload: HttpTypes.AdminUpdateOperator) =>
      sdk.client.fetch<HttpTypes.AdminOperatorResponse>(`/admin/operators/${id}`, {
        method: "POST",
        body: payload,
      }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: operatorsQueryKeys.detail(id) })
      queryClient.invalidateQueries({ queryKey: operatorsQueryKeys.lists() })
      options?.onSuccess?.(data, variables, context)
    },
    ...options,
  })
}

export const useDeleteOperator = (
  options?: UseMutationOptions<
    HttpTypes.AdminOperatorDeleteResponse,
    FetchError,
    string
  >
) => {
  return useMutation({
    mutationFn: (id: string) =>
      sdk.client.fetch<HttpTypes.AdminOperatorDeleteResponse>(`/admin/operators/${id}`, {
        method: "DELETE",
      }),
    onSuccess: (data, variables, context) => {
      queryClient.invalidateQueries({ queryKey: operatorsQueryKeys.detail(variables) })
      queryClient.invalidateQueries({ queryKey: operatorsQueryKeys.lists() })
      options?.onSuccess?.(data, variables, context)
    },
    ...options,
  })
}
