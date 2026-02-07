import { zodResolver } from "@hookform/resolvers/zod"
import { HttpTypes } from "@medusajs/framework/types"
import { Button, Input, toast } from "@medusajs/ui"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import * as zod from "zod"

import { Form } from "../../../../../components/common/form"
import { KeyboundForm } from "../../../../../components/utilities/keybound-form"
import { RouteDrawer } from "../../../../../components/modals"
import { useRouteModal } from "../../../../../components/modals/route-modal-provider"
import { useUpdateOperator } from "../../../../../hooks/api/operators"

const EditOperatorSchema = zod.object({
  first_name: zod.string().optional(),
  last_name: zod.string().optional(),
  phone: zod.string().optional(),
  age: zod.coerce.number().optional().nullable(),
  gender: zod.string().optional(),
  location: zod.string().optional(),
  dob: zod.string().optional(),
  instagram: zod.string().optional(),
  facebook: zod.string().optional(),
})

type EditOperatorFormValues = zod.infer<typeof EditOperatorSchema>

type EditOperatorFormProps = {
  operator: HttpTypes.AdminOperator
}

export const EditOperatorForm = ({ operator }: EditOperatorFormProps) => {
  const { t } = useTranslation()
  const { handleSuccess } = useRouteModal()

  const form = useForm<EditOperatorFormValues>({
    defaultValues: {
      first_name: operator.first_name || "",
      last_name: operator.last_name || "",
      phone: operator.phone || "",
      age: operator.age ?? undefined,
      gender: operator.gender || "",
      location: operator.location || "",
      dob: operator.dob || "",
      instagram: operator.socials?.instagram || "",
      facebook: operator.socials?.facebook || "",
    },
    resolver: zodResolver(EditOperatorSchema),
  })

  const { mutateAsync, isPending } = useUpdateOperator(operator.id)

  const handleSubmit = form.handleSubmit(async (values) => {
    const { instagram, facebook, ...rest } = values

    const payload = {
      ...rest,
      socials: instagram || facebook ? { instagram, facebook } : undefined,
    }

    await mutateAsync(payload, {
      onSuccess: () => {
        toast.success(
          t("operators.updateSuccess", "Operator updated successfully")
        )
        handleSuccess()
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  })

  return (
    <RouteDrawer.Form form={form}>
      <KeyboundForm
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col overflow-hidden"
      >
        <RouteDrawer.Body className="flex max-w-full flex-1 flex-col gap-y-8 overflow-y-auto">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Form.Field
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.firstName", "First Name")}</Form.Label>
                  <Form.Control>
                    <Input {...field} />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.lastName", "Last Name")}</Form.Label>
                  <Form.Control>
                    <Input {...field} />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
          </div>
          <Form.Field
            control={form.control}
            name="phone"
            render={({ field }) => (
              <Form.Item>
                <Form.Label>{t("fields.phone", "Phone")}</Form.Label>
                <Form.Control>
                  <Input {...field} type="tel" />
                </Form.Control>
                <Form.ErrorMessage />
              </Form.Item>
            )}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Form.Field
              control={form.control}
              name="age"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.age", "Age")}</Form.Label>
                  <Form.Control>
                    <Input {...field} type="number" value={field.value ?? ""} />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="gender"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.gender", "Gender")}</Form.Label>
                  <Form.Control>
                    <Input {...field} />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
          </div>
          <Form.Field
            control={form.control}
            name="dob"
            render={({ field }) => (
              <Form.Item>
                <Form.Label>{t("fields.dob", "Date of Birth")}</Form.Label>
                <Form.Control>
                  <Input {...field} type="date" />
                </Form.Control>
                <Form.ErrorMessage />
              </Form.Item>
            )}
          />
          <Form.Field
            control={form.control}
            name="location"
            render={({ field }) => (
              <Form.Item>
                <Form.Label>{t("fields.location", "Location")}</Form.Label>
                <Form.Control>
                  <Input {...field} />
                </Form.Control>
                <Form.ErrorMessage />
              </Form.Item>
            )}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Form.Field
              control={form.control}
              name="instagram"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.instagram", "Instagram")}</Form.Label>
                  <Form.Control>
                    <Input {...field} placeholder="@username" />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
            <Form.Field
              control={form.control}
              name="facebook"
              render={({ field }) => (
                <Form.Item>
                  <Form.Label>{t("fields.facebook", "Facebook")}</Form.Label>
                  <Form.Control>
                    <Input {...field} placeholder="username or URL" />
                  </Form.Control>
                  <Form.ErrorMessage />
                </Form.Item>
              )}
            />
          </div>
        </RouteDrawer.Body>
        <RouteDrawer.Footer>
          <div className="flex items-center justify-end gap-x-2">
            <RouteDrawer.Close asChild>
              <Button size="small" variant="secondary">
                {t("actions.cancel", "Cancel")}
              </Button>
            </RouteDrawer.Close>
            <Button size="small" type="submit" isLoading={isPending}>
              {t("actions.save", "Save")}
            </Button>
          </div>
        </RouteDrawer.Footer>
      </KeyboundForm>
    </RouteDrawer.Form>
  )
}
