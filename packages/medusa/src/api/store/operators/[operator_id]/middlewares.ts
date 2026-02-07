import { validateAndTransformQuery } from "@medusajs/framework"
import { MiddlewareRoute } from "@medusajs/framework/http"
import { StoreGetOperatorParams } from "./validators"

export const storeOperatorMiddlewares: MiddlewareRoute[] = [
  {
    method: ["GET"],
    matcher: "/store/operators/:operator_id",
    middlewares: [
      validateAndTransformQuery(StoreGetOperatorParams, {
        defaults: [
          "id",
          "first_name",
          "last_name",
          "avatar_url",
          "location",
          "socials",
          "metadata",
        ],
        isList: false,
      }),
    ],
  },
]
