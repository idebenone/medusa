import { PencilSquare, Trash } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/framework/types"
import { Container, Heading, Text, toast, usePrompt } from "@medusajs/ui"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"

import { ActionMenu } from "../../../../../components/common/action-menu"
import { useDeleteOperator } from "../../../../../hooks/api/operators"

type OperatorGeneralSectionProps = {
  operator: HttpTypes.AdminOperator
}

export const OperatorGeneralSection = ({
  operator,
}: OperatorGeneralSectionProps) => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const prompt = usePrompt()

  const { mutateAsync: deleteOperator } = useDeleteOperator()

  const name = [operator.first_name, operator.last_name]
    .filter(Boolean)
    .join(" ")

  const handleDelete = async () => {
    const res = await prompt({
      title: t("general.areYouSure", "Are you sure?"),
      description: t(
        "operators.deleteWarning",
        `You are about to delete the operator "${name || operator.email}". This action cannot be undone.`
      ),
      verificationText: name || operator.email,
      verificationInstruction: t("general.typeToConfirm", "Type to confirm"),
      confirmText: t("actions.delete", "Delete"),
      cancelText: t("actions.cancel", "Cancel"),
    })

    if (!res) return

    await deleteOperator(operator.id, {
      onSuccess: () => {
        toast.success(
          t("operators.deleteSuccess", `Operator "${name || operator.email}" deleted successfully`)
        )
        navigate("/operators")
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  }

  return (
    <Container className="divide-y p-0">
      <div className="flex items-center justify-between px-6 py-4">
        <Heading>{name || operator.email}</Heading>
        <ActionMenu
          groups={[
            {
              actions: [
                {
                  label: t("actions.edit", "Edit"),
                  to: "edit",
                  icon: <PencilSquare />,
                },
              ],
            },
            {
              actions: [
                {
                  label: t("actions.delete", "Delete"),
                  onClick: handleDelete,
                  icon: <Trash />,
                },
              ],
            },
          ]}
        />
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.email", "Email")}
        </Text>
        <Text size="small" leading="compact">
          {operator.email}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.name", "Name")}
        </Text>
        <Text size="small" leading="compact">
          {name || "-"}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.phone", "Phone")}
        </Text>
        <Text size="small" leading="compact">
          {operator.phone || "-"}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.age", "Age")}
        </Text>
        <Text size="small" leading="compact">
          {operator.age ?? "-"}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.gender", "Gender")}
        </Text>
        <Text size="small" leading="compact">
          {operator.gender || "-"}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.location", "Location")}
        </Text>
        <Text size="small" leading="compact">
          {operator.location || "-"}
        </Text>
      </div>

      <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
        <Text size="small" leading="compact" weight="plus">
          {t("fields.dob", "Date of Birth")}
        </Text>
        <Text size="small" leading="compact">
          {operator.dob || "-"}
        </Text>
      </div>

      {operator.socials && (
        <div className="text-ui-fg-subtle grid grid-cols-2 items-center px-6 py-4">
          <Text size="small" leading="compact" weight="plus">
            {t("fields.socials", "Social Media")}
          </Text>
          <div className="flex flex-col gap-1">
            {operator.socials.instagram && (
              <Text size="small" leading="compact">
                Instagram: {operator.socials.instagram}
              </Text>
            )}
            {operator.socials.facebook && (
              <Text size="small" leading="compact">
                Facebook: {operator.socials.facebook}
              </Text>
            )}
          </div>
        </div>
      )}
    </Container>
  )
}
