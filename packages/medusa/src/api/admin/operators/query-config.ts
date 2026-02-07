export enum Entities {
  operator = "operator",
}

export const defaultAdminOperatorFields = [
  "id",
  "first_name",
  "last_name",
  "email",
  "avatar_url",
  "metadata",
  "age",
  "phone",
  "socials",
  "gender",
  "dob",
  "location",
  "created_at",
  "updated_at",
  "deleted_at",
]

export const retrieveTransformQueryConfig = {
  defaults: defaultAdminOperatorFields,
  isList: false,
  entity: Entities.operator,
}

export const listTransformQueryConfig = {
  ...retrieveTransformQueryConfig,
  isList: true,
  entity: Entities.operator,
}
