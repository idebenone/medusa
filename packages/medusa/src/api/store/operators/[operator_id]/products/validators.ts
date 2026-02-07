import { z } from "@medusajs/framework/zod"
import {
  applyAndAndOrOperators,
  GetProductsParams,
  StoreGetProductParamsDirectFields,
  recursivelyNormalizeSchema,
  transformProductParams,
} from "../../../../utils/common-validators"
import {
  createFindParams,
  createOperatorMap,
} from "../../../../utils/validators"

export const StoreGetOperatorProductsParamsFields = z
  .object({
    region_id: z.string().optional(),
    country_code: z.string().optional(),
    province: z.string().optional(),
    cart_id: z.string().optional(),
  })
  .merge(GetProductsParams)
  .strict()

const StoreGetProductVariantsParamsFields = z.object({
  q: z.string().optional(),
  id: z.union([z.string(), z.array(z.string())]).optional(),
  sku: z.union([z.string(), z.array(z.string())]).optional(),
  options: z
    .object({ value: z.string().optional(), option_id: z.string().optional() })
    .optional(),
  created_at: createOperatorMap().optional(),
  updated_at: createOperatorMap().optional(),
  deleted_at: createOperatorMap().optional(),
})

export type StoreGetOperatorProductsParamsType = z.infer<
  typeof StoreGetOperatorProductsParams
>

export const StoreGetOperatorProductsParams = createFindParams({
  offset: 0,
  limit: 50,
})
  .merge(StoreGetOperatorProductsParamsFields)
  .merge(
    z
      .object({
        variants: z
          .object({
            options: z
              .object({
                value: z.string().optional(),
                option_id: z.string().optional(),
              })
              .optional(),
          })
          .merge(applyAndAndOrOperators(StoreGetProductVariantsParamsFields))
          .optional(),
      })
      .merge(applyAndAndOrOperators(StoreGetProductParamsDirectFields))
      .strict()
  )
  .transform(recursivelyNormalizeSchema(transformProductParams) as any)
