import { HttpTypes } from "@medusajs/framework/types"
import { UIMatch } from "react-router-dom"

export const OperatorDetailBreadcrumb = (
  props: UIMatch<HttpTypes.AdminOperatorResponse>
) => {
  const { data } = props

  if (!data?.operator) {
    return null
  }

  const name = [data.operator.first_name, data.operator.last_name]
    .filter(Boolean)
    .join(" ")

  return <span>{name || data.operator.email}</span>
}
