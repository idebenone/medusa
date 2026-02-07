import { Heading } from "@medusajs/ui"
import { useTranslation } from "react-i18next"
import { useParams } from "react-router-dom"

import { RouteDrawer } from "../../../components/modals"
import { useOperator } from "../../../hooks/api/operators"
import { EditOperatorForm } from "./components/edit-operator-form"

export const OperatorEdit = () => {
  const { t } = useTranslation()
  const { id } = useParams()

  const { operator, isPending: isLoading, isError, error } = useOperator(id!)

  if (isError) {
    throw error
  }

  return (
    <RouteDrawer>
      <RouteDrawer.Header>
        <Heading>{t("operators.edit", "Edit Operator")}</Heading>
      </RouteDrawer.Header>
      {!isLoading && operator && <EditOperatorForm operator={operator} />}
    </RouteDrawer>
  )
}
