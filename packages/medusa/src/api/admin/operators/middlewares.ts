import {
  validateAndTransformBody,
  validateAndTransformQuery,
} from "@medusajs/framework"
import { MiddlewareRoute } from "@medusajs/framework/http"
import { PolicyOperation } from "@medusajs/framework/utils"
import * as QueryConfig from "./query-config"
import { Entities } from "./query-config"
import {
  AdminCreateOperator,
  AdminGetOperatorParams,
  AdminGetOperatorsParams,
  AdminUpdateOperator,
} from "./validators"

export const adminOperatorRoutesMiddlewares: MiddlewareRoute[] = [
  {
    method: ["GET"],
    matcher: "/admin/operators",
    middlewares: [
      validateAndTransformQuery(
        AdminGetOperatorsParams,
        QueryConfig.listTransformQueryConfig
      ),
    ],
    policies: [
      {
        resource: Entities.operator,
        operation: PolicyOperation.read,
      },
    ],
  },
  {
    method: ["POST"],
    matcher: "/admin/operators",
    middlewares: [
      validateAndTransformBody(AdminCreateOperator),
      validateAndTransformQuery(
        AdminGetOperatorParams,
        QueryConfig.retrieveTransformQueryConfig
      ),
    ],
    policies: [
      {
        resource: Entities.operator,
        operation: PolicyOperation.create,
      },
    ],
  },
  {
    method: ["GET"],
    matcher: "/admin/operators/:id",
    middlewares: [
      validateAndTransformQuery(
        AdminGetOperatorParams,
        QueryConfig.retrieveTransformQueryConfig
      ),
    ],
    policies: [
      {
        resource: Entities.operator,
        operation: PolicyOperation.read,
      },
    ],
  },
  {
    method: ["POST"],
    matcher: "/admin/operators/:id",
    middlewares: [
      validateAndTransformBody(AdminUpdateOperator),
      validateAndTransformQuery(
        AdminGetOperatorParams,
        QueryConfig.retrieveTransformQueryConfig
      ),
    ],
    policies: [
      {
        resource: Entities.operator,
        operation: PolicyOperation.update,
      },
    ],
  },
  {
    method: ["DELETE"],
    matcher: "/admin/operators/:id",
    policies: [
      {
        resource: Entities.operator,
        operation: PolicyOperation.delete,
      },
    ],
  },
]
