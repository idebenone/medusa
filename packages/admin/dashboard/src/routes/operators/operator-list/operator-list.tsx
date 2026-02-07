import { useExtension } from "../../../providers/extension-provider"
import { SingleColumnPage } from "../../../components/layout/pages"
import { OperatorListTable } from "./components/operator-list-table"

export const OperatorList = () => {
  const { getWidgets } = useExtension()

  return (
    <SingleColumnPage
      widgets={{
        after: getWidgets("operator.list.after"),
        before: getWidgets("operator.list.before"),
      }}
      hasOutlet
    >
      <OperatorListTable />
    </SingleColumnPage>
  )
}
