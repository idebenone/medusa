import { useLoaderData, useParams } from "react-router-dom"
import { useExtension } from "../../../providers/extension-provider"
import { SingleColumnPage } from "../../../components/layout/pages"
import { SingleColumnPageSkeleton } from "../../../components/common/skeleton"
import { useOperator } from "../../../hooks/api/operators"
import { OperatorGeneralSection } from "./components/operator-general-section"
import { operatorLoader } from "./loader"

export const OperatorDetail = () => {
  const initialData = useLoaderData() as Awaited<
    ReturnType<typeof operatorLoader>
  >

  const { id } = useParams()
  const {
    operator,
    isPending: isLoading,
    isError,
    error,
  } = useOperator(id!, undefined, {
    initialData,
  })

  const { getWidgets } = useExtension()

  if (isLoading || !operator) {
    return <SingleColumnPageSkeleton sections={1} showJSON showMetadata />
  }

  if (isError) {
    throw error
  }

  return (
    <SingleColumnPage
      data={operator}
      showJSON
      showMetadata
      hasOutlet
      widgets={{
        after: getWidgets("operator.details.after"),
        before: getWidgets("operator.details.before"),
      }}
    >
      <OperatorGeneralSection operator={operator} />
    </SingleColumnPage>
  )
}
