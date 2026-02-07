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
