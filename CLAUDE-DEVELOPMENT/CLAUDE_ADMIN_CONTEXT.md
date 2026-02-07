# Admin Dashboard Context (Claude Reference)

Internal reference for understanding and modifying the Medusa admin dashboard.

## Quick Reference Paths

| Component | Path |
|-----------|------|
| Dashboard UI | `packages/admin/dashboard/src/` |
| Admin API Routes | `packages/medusa/src/api/admin/` |
| Core Flows/Workflows | `packages/core/core-flows/src/` |
| Module Services | `packages/modules/` |
| Types | `packages/core/types/src/http/` |

---

## Frontend (Dashboard UI)

**Location**: `packages/admin/dashboard/`

### Tech Stack
- React 18, React Router 6, TanStack Query 5
- react-hook-form + Zod validation
- Tailwind CSS + @medusajs/ui components
- Vite bundler
- i18next (18+ languages)

### Directory Structure
```
src/
├── routes/           # Pages (36 feature areas)
├── components/       # Reusable UI
│   ├── common/       # Shared widgets (32 types)
│   ├── layout/       # MainLayout, TwoColumnPage, SingleColumnPage
│   ├── data-table/   # Table components
│   └── modals/       # Dialog components
├── hooks/api/        # 47 API query/mutation hooks
├── providers/        # Context providers
├── lib/
│   ├── client/       # SDK client setup
│   └── query-key-factory.ts
├── i18n/             # Translations
└── dashboard-app/    # Core orchestration & routing
```

### Route Pattern
```
src/routes/[feature]/[action]/
├── index.ts          # Exports Component + loader
├── [name].tsx        # Page component
├── loader.ts         # Data prefetch
└── components/       # Feature-specific components
```

### API Hook Pattern
```typescript
// src/hooks/api/products.tsx
import { sdk } from "../../lib/client"
import { productsQueryKeys } from "../../lib/query-key-factory"

export const useProducts = (query?, options?) => {
  return useQuery({
    queryKey: productsQueryKeys.list(query),
    queryFn: () => sdk.admin.product.list(query),
    ...options
  })
}

export const useCreateProduct = (options?) => {
  return useMutation({
    mutationFn: (payload) => sdk.admin.product.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: productsQueryKeys.lists() })
    }
  })
}
```

### Key Entry Points
- `src/main.tsx` - React root
- `src/app.tsx` - Plugin loading
- `src/dashboard-app/dashboard-app.tsx` - Core app class
- `src/dashboard-app/routes/get-route.map.tsx` - Route definitions
- `src/providers/providers.tsx` - Context stack

### Extension System
```typescript
// Injection zones for widgets
"product.list.before", "product.list.after"
"product.details.before", "product.details.after"
// etc.

// Access via hook
const { getWidgets, getFormFields } = useExtension()
```

---

## Backend (Admin API)

**Location**: `packages/medusa/src/api/admin/`

### File-Based Routing
```
admin/
├── products/
│   ├── route.ts           # GET/POST /admin/products
│   ├── middlewares.ts     # Validation + RBAC
│   ├── validators.ts      # Zod schemas
│   ├── query-config.ts    # Default fields
│   ├── helpers.ts         # Utilities
│   └── [id]/
│       └── route.ts       # GET/DELETE /admin/products/:id
```

### Route Handler Pattern
```typescript
import { createProductsWorkflow } from "@medusajs/core-flows"
import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

// List
export const GET = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse<HttpTypes.AdminProductListResponse>
) => {
  const remoteQuery = req.scope.resolve(ContainerRegistrationKeys.REMOTE_QUERY)
  const query = remoteQueryObjectFromString({
    entryPoint: "product",
    variables: {
      filters: req.filterableFields,
      ...req.queryConfig.pagination,
    },
    fields: req.queryConfig.fields,
  })
  const { rows, metadata } = await remoteQuery(query)
  res.json({ products: rows, count: metadata.count })
}

// Create
export const POST = async (
  req: AuthenticatedMedusaRequest<HttpTypes.AdminCreateProduct>,
  res: MedusaResponse<HttpTypes.AdminProductResponse>
) => {
  const { result } = await createProductsWorkflow(req.scope).run({
    input: { products: [req.validatedBody] },
  })
  res.status(200).json({ product: result[0] })
}

// Delete (in [id]/route.ts)
export const DELETE = async (req, res) => {
  await deleteProductsWorkflow(req.scope).run({
    input: { ids: [req.params.id] },
  })
  res.status(200).json({ id: req.params.id, object: "product", deleted: true })
}
```

### Request Object Properties
```typescript
req.params              // URL params (:id)
req.validatedBody       // Validated body (from middleware)
req.validatedQuery      // Validated query params
req.filterableFields    // Normalized filters
req.queryConfig.fields  // Requested fields
req.queryConfig.pagination  // { skip, take }
req.auth_context.actor_id   // Current user ID
req.scope               // DI container
```

### Middleware Configuration
```typescript
// middlewares.ts
export const adminProductRoutesMiddlewares: MiddlewareRoute[] = [
  {
    method: ["POST"],
    matcher: "/admin/products",
    middlewares: [
      validateAndTransformBody(AdminCreateProduct),
      validateAndTransformQuery(AdminGetProductParams, queryConfig),
    ],
    policies: [
      { resource: Entities.product, operation: PolicyOperation.create },
    ],
  },
]
```

### Validators
```typescript
// validators.ts
import { z } from "zod"
import { createFindParams, createSelectParams } from "../../utils/validators"

export const AdminCreateProduct = z.object({
  title: z.string(),
  handle: z.string().optional(),
  status: z.enum(["draft", "published"]).optional(),
})

export const AdminGetProductsParams = createFindParams({ limit: 50, offset: 0 })
```

### Query Config
```typescript
// query-config.ts
export const defaultAdminProductFields = [
  "id", "title", "status", "created_at",
  "*variants", "*variants.prices",
]

export const listProductQueryConfig = {
  defaults: defaultAdminProductFields,
  isList: true,
  defaultLimit: 50,
}
```

---

## Workflows

**Location**: `packages/core/core-flows/src/`

### Step Pattern
```typescript
import { createStep, StepResponse } from "@medusajs/framework/workflows-sdk"

export const deleteProductsStep = createStep(
  "delete-products",
  async (ids: string[], { container }) => {
    const productModule = container.resolve(Modules.PRODUCT)
    await productModule.softDeleteProducts(ids)
    return new StepResponse(void 0, ids)
  },
  // Compensation (rollback)
  async (ids, { container }) => {
    const productModule = container.resolve(Modules.PRODUCT)
    await productModule.restoreProducts(ids)
  }
)
```

### Workflow Pattern
```typescript
import { createWorkflow, WorkflowData, WorkflowResponse } from "@medusajs/framework/workflows-sdk"

export const deleteProductsWorkflow = createWorkflow(
  "delete-products",
  (input: WorkflowData<{ ids: string[] }>) => {
    deleteProductsStep(input.ids)
    return new WorkflowResponse(void 0)
  }
)
```

---

## Module Services

**Location**: `packages/modules/[module]/src/services/`

### Service Pattern
```typescript
import { MedusaService } from "@medusajs/framework/utils"

export class ProductModuleService
  extends MedusaService<{ Product: { dto: ProductDTO } }>({ Product })
  implements IProductModuleService
{
  @InjectManager()
  async listProducts(
    filters: FilterableProductProps,
    @MedusaContext() sharedContext: Context = {}
  ) {
    return await this.productService_.list(filters, sharedContext)
  }
}
```

---

## Adding New Admin Feature Checklist

### Backend
1. Create folder: `packages/medusa/src/api/admin/[resource]/`
2. Add `route.ts` with HTTP handlers
3. Add `validators.ts` with Zod schemas
4. Add `middlewares.ts` with validation + policies
5. Add `query-config.ts` with default fields
6. Create workflow in `packages/core/core-flows/src/[resource]/`
7. Add types to `packages/core/types/src/http/[resource]/`

### Frontend
1. Create route folder: `packages/admin/dashboard/src/routes/[resource]/`
2. Add API hooks: `packages/admin/dashboard/src/hooks/api/[resource].tsx`
3. Add to route map: `src/dashboard-app/routes/get-route.map.tsx`
4. Add translations: `src/i18n/translations/en.json`

---

## Common Imports

### Backend
```typescript
// HTTP
import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"

// Utils
import { ContainerRegistrationKeys, MedusaError, Modules } from "@medusajs/framework/utils"

// Workflows
import { createProductsWorkflow } from "@medusajs/core-flows"

// Types
import { HttpTypes } from "@medusajs/framework/types"
```

### Frontend
```typescript
// Hooks
import { useProducts, useCreateProduct } from "../../../hooks/api/products"

// UI
import { Button, Container, Heading } from "@medusajs/ui"

// Layout
import { SingleColumnPage, TwoColumnPage } from "../../../components/layout/pages"

// Forms
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
```

---

## Testing

```bash
# Dashboard tests (Vitest)
yarn workspace @medusajs/dashboard test

# Backend unit tests
yarn workspace @medusajs/medusa test

# HTTP integration tests
yarn test:integration:http

# API integration tests
yarn test:integration:api
```

---

## Key Files Reference

| Purpose | File |
|---------|------|
| Route map | `packages/admin/dashboard/src/dashboard-app/routes/get-route.map.tsx` |
| SDK client | `packages/admin/dashboard/src/lib/client/client.ts` |
| Query keys | `packages/admin/dashboard/src/lib/query-key-factory.ts` |
| API validators util | `packages/medusa/src/api/utils/validators.ts` |
| HTTP types | `packages/core/types/src/http/` |
| Core flows index | `packages/core/core-flows/src/` |
