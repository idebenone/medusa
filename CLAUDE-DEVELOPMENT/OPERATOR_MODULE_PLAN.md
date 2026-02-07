# Operator Module Implementation Plan

## Overview

Create a new "operator" module with database model, authentication support, and admin API routes for onboarding operators from the admin panel.

## Operator Model Fields

| Field | Type | Notes |
|-------|------|-------|
| id | string | Primary key with prefix "op" |
| first_name | string | Searchable, nullable |
| last_name | string | Searchable, nullable |
| email | string | Searchable, unique (with soft delete) |
| avatar_url | string | Nullable |
| metadata | json | Nullable |
| age | number | Nullable |
| phone | string | Nullable (stored as text for international formats) |
| socials | json | `{instagram: string, facebook: string}` |
| gender | string | Nullable |
| dob | datetime | Date of birth, nullable |
| location | string | Nullable |

## Implementation Tasks

### Phase 1: Core Module Setup

#### 1.1 Create Module Directory Structure
```
packages/modules/operator/
├── src/
│   ├── index.ts                    # Module registration
│   ├── models/
│   │   ├── index.ts                # Barrel export
│   │   └── operator.ts             # Model definition
│   ├── services/
│   │   ├── index.ts                # Barrel export
│   │   └── operator-module.ts      # Main service class
│   └── migrations/                 # Auto-generated
├── integration-tests/
│   └── __tests__/
│       └── operator.spec.ts
├── package.json
├── tsconfig.json
└── jest.config.js
```

#### 1.2 Create Operator Model (`packages/modules/operator/src/models/operator.ts`)
```typescript
import { model } from "@medusajs/framework/utils"

export const Operator = model
  .define("operator", {
    id: model.id({ prefix: "op" }).primaryKey(),
    first_name: model.text().searchable().nullable(),
    last_name: model.text().searchable().nullable(),
    email: model.text().searchable(),
    avatar_url: model.text().nullable(),
    metadata: model.json().nullable(),
    age: model.number().nullable(),
    phone: model.text().nullable(),
    socials: model.json().nullable(),
    gender: model.text().nullable(),
    dob: model.dateTime().nullable(),
    location: model.text().nullable(),
  })
  .indexes([
    {
      unique: true,
      on: ["email"],
      where: "deleted_at IS NULL",
    },
  ])
```

#### 1.3 Create Operator Service (`packages/modules/operator/src/services/operator-module.ts`)
- Extend `MedusaService<{ Operator: { dto: OperatorDTO } }>`
- Implement CRUD methods with proper decorators
- Use `@InjectManager()`, `@EmitEvents()`, `@MedusaContext()`

#### 1.4 Create Module Registration (`packages/modules/operator/src/index.ts`)
```typescript
import { Module } from "@medusajs/framework/utils"
import OperatorModuleService from "./services/operator-module"

export const OPERATOR_MODULE = "operator"

export default Module(OPERATOR_MODULE, {
  service: OperatorModuleService,
})
```

### Phase 2: Type Definitions

#### 2.1 Create Operator Types (`packages/core/types/src/operator/`)
```
operator/
├── index.ts
├── common.ts           # OperatorDTO, FilterableOperatorProps
├── mutations.ts        # CreateOperatorDTO, UpdateOperatorDTO
└── service.ts          # IOperatorModuleService interface
```

#### 2.2 Add HTTP Types (`packages/core/types/src/http/operator/`)
```
operator/
├── index.ts
├── admin/
│   ├── index.ts
│   ├── entities.ts     # AdminOperator type
│   ├── payloads.ts     # Request types
│   ├── queries.ts      # Query params
│   └── responses.ts    # Response types
└── store/              # (If needed later)
```

### Phase 3: Workflows & Steps

#### 3.1 Create Operator Steps (`packages/core/core-flows/src/operator/steps/`)
- `create-operators.ts` - Create operator records
- `update-operators.ts` - Update operator records
- `delete-operators.ts` - Soft delete operators

#### 3.2 Create Operator Workflows (`packages/core/core-flows/src/operator/workflows/`)
- `create-operators.ts` - CRUD workflow for creating operators
- `create-operator-account.ts` - Create operator with auth identity linking
- `update-operators.ts` - CRUD workflow for updating
- `delete-operators.ts` - CRUD workflow for deleting
- `remove-operator-account.ts` - Delete with auth cleanup

#### 3.3 Key Workflow: `create-operator-account.ts`
```typescript
export const createOperatorAccountWorkflow = createWorkflow(
  "create-operator-account",
  (input: WorkflowData<CreateOperatorAccountWorkflowInput>) => {
    const operators = createOperatorsWorkflow.runAsStep({
      input: { operators: [input.operatorData] },
    })

    const operator = transform(operators, (ops) => ops[0])

    setAuthAppMetadataStep({
      authIdentityId: input.authIdentityId,
      actorType: "operator",  // Links auth to operator
      value: operator.id,
    })

    return new WorkflowResponse(operator)
  }
)
```

### Phase 4: Admin API Routes

#### 4.1 Create Admin Routes (`packages/medusa/src/api/admin/operators/`)
```
operators/
├── route.ts            # GET (list), POST (create)
├── [id]/
│   └── route.ts        # GET, POST (update), DELETE
├── validators.ts       # Zod schemas
├── middlewares.ts      # Middleware configuration
├── query-config.ts     # Field definitions
└── helpers.ts          # refetchOperator utility
```

#### 4.2 Route Handlers

**POST /admin/operators** (Create with auth):
1. Register auth identity via `authService.register("emailpass", ...)`
2. Run `createOperatorAccountWorkflow` with auth identity ID
3. Return operator with JWT token

**GET /admin/operators** (List):
- Use `refetchEntities` with filters, pagination, fields

**GET /admin/operators/:id** (Retrieve):
- Use `refetchEntity` by ID

**POST /admin/operators/:id** (Update):
- Run `updateOperatorsWorkflow`

**DELETE /admin/operators/:id** (Delete):
- Run `removeOperatorAccountWorkflow`

#### 4.3 Validators (`validators.ts`)
```typescript
export const AdminCreateOperator = z.object({
  email: z.string().email(),
  password: z.string().min(8),  // For auth
  first_name: z.string().nullish(),
  last_name: z.string().nullish(),
  avatar_url: z.string().nullish(),
  age: z.number().int().positive().nullish(),
  phone: z.string().nullish(),
  socials: z.object({
    instagram: z.string().nullish(),
    facebook: z.string().nullish(),
  }).nullish(),
  gender: z.string().nullish(),
  dob: z.coerce.date().nullish(),
  location: z.string().nullish(),
  metadata: z.record(z.unknown()).nullish(),
})
```

#### 4.4 Middlewares (`middlewares.ts`)
- Apply `validateAndTransformBody` for POST
- Apply `validateAndTransformQuery` for GET/list
- Add RBAC policies for `operator` resource

### Phase 5: Module Registration

#### 5.1 Add to Module Package Names (`packages/core/utils/src/modules-sdk/definition.ts`)
```typescript
export const Modules = {
  // ... existing
  OPERATOR: "operator",
}

export const MODULE_PACKAGE_NAMES = {
  // ... existing
  [Modules.OPERATOR]: "@medusajs/medusa/operator",
}
```

#### 5.2 Add Module Definition (`packages/core/modules-sdk/src/definitions.ts`)
```typescript
[Modules.OPERATOR]: {
  key: Modules.OPERATOR,
  defaultPackage: MODULE_PACKAGE_NAMES[Modules.OPERATOR],
  label: "Operator",
  isRequired: false,
  isQueryable: true,
  dependencies: [Modules.EVENT_BUS],
  defaultModuleDeclaration: {
    scope: MODULE_SCOPE.INTERNAL,
  },
}
```

#### 5.3 Export from Medusa Package (`packages/medusa/src/modules/index.ts`)
Add operator module export for bundled access.

### Phase 6: Authentication Support

The auth system already supports custom actor types. Key integration points:

1. **Registration endpoint**: `/auth/operator/emailpass/register`
   - Creates AuthIdentity with ProviderIdentity (email/password)
   - Returns auth identity ID for linking

2. **Login endpoint**: `/auth/operator/emailpass`
   - Authenticates and returns JWT with `operator_id` from `app_metadata`

3. **Auth linking**:
   - `setAuthAppMetadataStep` stores `{ operator_id: "op_xxx" }` in auth identity
   - JWT token includes `actor_type: "operator"` and `actor_id`

### Phase 7: Integration & Testing

#### 7.1 Integration Tests
- Test operator CRUD operations
- Test auth registration and login flow
- Test admin route permissions

#### 7.2 Generate Migrations
```bash
yarn workspace @medusajs/operator run migration:generate
```

## File Changes Summary

### New Files (to create)
| File | Description |
|------|-------------|
| `packages/modules/operator/` | Entire module directory |
| `packages/core/types/src/operator/` | Type definitions |
| `packages/core/types/src/http/operator/` | HTTP types |
| `packages/core/core-flows/src/operator/` | Workflows and steps |
| `packages/medusa/src/api/admin/operators/` | Admin API routes |

### Modified Files
| File | Changes |
|------|---------|
| `packages/core/utils/src/modules-sdk/definition.ts` | Add OPERATOR to Modules enum |
| `packages/core/modules-sdk/src/definitions.ts` | Add ModulesDefinition entry |
| `packages/core/types/src/index.ts` | Export operator types |
| `packages/core/types/src/http/index.ts` | Export HTTP operator types |
| `packages/core/core-flows/src/index.ts` | Export operator workflows |
| `packages/medusa/src/api/admin/middlewares.ts` | Register operator middlewares |

## Execution Order

1. Create module structure and model
2. Create service class
3. Add type definitions
4. Create workflows and steps
5. Add to module definitions
6. Create admin API routes
7. Register middlewares
8. Generate and run migrations
9. Test the complete flow

## Questions for Clarification

1. **Phone field**: Should phone be stored as string (to support international formats like +1-555-123-4567) or number?
   - **Recommendation**: String for international format support

2. **Gender field**: Should this be an enum with predefined values or free-form text?
   - **Recommendation**: Text field for flexibility

3. **Operator roles/permissions**: Should operators have their own RBAC roles separate from users?
   - **Recommendation**: Can add later if needed

4. **Email verification**: Should operators require email verification before activation?
   - **Recommendation**: Can add later via workflow hook
