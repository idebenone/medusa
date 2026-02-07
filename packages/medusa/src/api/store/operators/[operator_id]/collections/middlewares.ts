import * as QueryConfig from "./query-config"
import { MiddlewareRoute } from "@medusajs/framework/http"
import { validateAndTransformQuery } from "@medusajs/framework"
import { StoreGetOperatorCollectionsParams } from "./validators"

export const storeOperatorCollectionsMiddlewares: MiddlewareRoute[] = [
  {
    method: ["GET"],
    matcher: "/store/operators/:operator_id/collections",
    middlewares: [
      validateAndTransformQuery(
        StoreGetOperatorCollectionsParams,
        QueryConfig.listTransformQueryConfig
      ),
    ],
  },
]
