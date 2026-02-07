export const defaultStoreOperatorCollectionFields = [
  "id",
  "title",
  "handle",
  "created_at",
  "updated_at",
  "metadata",
  "operator_id",
]

export const listTransformQueryConfig = {
  defaults: defaultStoreOperatorCollectionFields,
  defaultLimit: 10,
  isList: true,
}
