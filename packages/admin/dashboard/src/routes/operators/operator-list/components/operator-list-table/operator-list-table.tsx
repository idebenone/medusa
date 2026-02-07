import { PencilSquare, Trash } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/framework/types"
import { Container, createDataTableColumnHelper, toast, usePrompt } from "@medusajs/ui"
import { keepPreviousData } from "@tanstack/react-query"
import { useMemo } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"

import { DataTable } from "../../../../../components/data-table"
import { useDataTableDateColumns } from "../../../../../components/data-table/helpers/general/use-data-table-date-columns"
import { useDataTableDateFilters } from "../../../../../components/data-table/helpers/general/use-data-table-date-filters"
import { useQueryParams } from "../../../../../hooks/use-query-params"
import { useOperators, useDeleteOperator } from "../../../../../hooks/api/operators"

const PAGE_SIZE = 20

const columnHelper = createDataTableColumnHelper<HttpTypes.AdminOperator>()

export const OperatorListTable = () => {
  const { t } = useTranslation();

  const { q, order, offset } = useQueryParams(["q", "order", "offset"])

  const { operators, count, isPending, isError, error } = useOperators(
    {
      q,
      order,
      offset: offset ? parseInt(offset) : 0,
      limit: PAGE_SIZE,
    },
    {
      placeholderData: keepPreviousData,
    }
  )

  const columns = useColumns()
  const filters = useFilters()

  if (isError) {
    throw error
  }

  return (
    <Container className="divide-y p-0">
      <DataTable
        data={operators ?? []}
        columns={columns}
        filters={filters}
        getRowId={(row) => row.id}
        rowCount={count ?? 0}
        pageSize={PAGE_SIZE}
        heading={t("operators.domain", "Operators")}
        rowHref={(row) => `${row.id}`}
        isLoading={isPending}
        action={{
          label: t("operators.create", "Create Operator"),
          to: "create",
        }}
        emptyState={{
          empty: {
            heading: t("operators.list.empty.heading", "No operators"),
            description: t(
              "operators.list.empty.description",
              "Create your first operator to get started."
            ),
          },
          filtered: {
            heading: t("operators.list.filtered.heading", "No results"),
            description: t(
              "operators.list.filtered.description",
              "Try changing your filters."
            ),
          },
        }}
      />
    </Container>
  )
}

const useColumns = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const prompt = usePrompt()
  const { mutateAsync: deleteOperator } = useDeleteOperator()
  const dateColumns = useDataTableDateColumns<HttpTypes.AdminOperator>()

  return useMemo(
    () => [
      columnHelper.accessor("email", {
        header: t("fields.email", "Email"),
        cell: ({ row }) => row.original.email,
        enableSorting: true,
        sortAscLabel: t("filters.sorting.alphabeticallyAsc", "A-Z"),
        sortDescLabel: t("filters.sorting.alphabeticallyDesc", "Z-A"),
      }),
      columnHelper.accessor("first_name", {
        header: t("fields.firstName", "First Name"),
        cell: ({ row }) => row.original.first_name || "-",
        enableSorting: true,
        sortAscLabel: t("filters.sorting.alphabeticallyAsc", "A-Z"),
        sortDescLabel: t("filters.sorting.alphabeticallyDesc", "Z-A"),
      }),
      columnHelper.accessor("last_name", {
        header: t("fields.lastName", "Last Name"),
        cell: ({ row }) => row.original.last_name || "-",
        enableSorting: true,
        sortAscLabel: t("filters.sorting.alphabeticallyAsc", "A-Z"),
        sortDescLabel: t("filters.sorting.alphabeticallyDesc", "Z-A"),
      }),
      columnHelper.accessor("phone", {
        header: t("fields.phone", "Phone"),
        cell: ({ row }) => row.original.phone || "-",
      }),
      columnHelper.accessor("location", {
        header: t("fields.location", "Location"),
        cell: ({ row }) => row.original.location || "-",
      }),
      ...dateColumns,
      columnHelper.action({
        actions: (ctx) => {
          const operator = ctx.row.original
          const name = [operator.first_name, operator.last_name]
            .filter(Boolean)
            .join(" ") || operator.email

          return [
            {
              label: t("actions.edit", "Edit"),
              icon: <PencilSquare />,
              onClick: () => {
                navigate(`${operator.id}/edit`)
              },
            },
            {
              label: t("actions.delete", "Delete"),
              icon: <Trash />,
              onClick: async () => {
                const res = await prompt({
                  title: t("general.areYouSure", "Are you sure?"),
                  description: t(
                    "operators.deleteWarning",
                    `You are about to delete the operator "${name}". This action cannot be undone.`
                  ),
                  confirmText: t("actions.delete", "Delete"),
                  cancelText: t("actions.cancel", "Cancel"),
                })

                if (!res) return

                try {
                  await deleteOperator(operator.id)
                  toast.success(
                    t("operators.delete.success", "Operator deleted successfully")
                  )
                } catch (error: any) {
                  toast.error(error.message)
                }
              },
            },
          ]
        },
      }),
    ],
    [t, navigate, dateColumns, prompt, deleteOperator]
  )
}

const useFilters = () => {
  const dateFilters = useDataTableDateFilters()
  return useMemo(() => dateFilters, [dateFilters])
}
