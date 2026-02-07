import { zodResolver } from "@hookform/resolvers/zod"
import { Button, Heading, Input, Text, toast } from "@medusajs/ui"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import * as zod from "zod"

import { Form } from "../../../../../components/common/form"
import { KeyboundForm } from "../../../../../components/utilities/keybound-form"
import { RouteFocusModal } from "../../../../../components/modals"
import { useRouteModal } from "../../../../../components/modals/route-modal-provider"
import { useCreateOperator } from "../../../../../hooks/api/operators"

const CreateOperatorSchema = zod.object({
  email: zod.string().email("Please enter a valid email address"),
  password: zod.string().min(8, "Password must be at least 8 characters"),
  first_name: zod.string().optional(),
  last_name: zod.string().optional(),
  phone: zod.string().optional(),
  age: zod.coerce.number().optional(),
  gender: zod.string().optional(),
  location: zod.string().optional(),
  dob: zod.string().optional(),
  instagram: zod.string().optional(),
  facebook: zod.string().optional(),
})

type CreateOperatorFormValues = zod.infer<typeof CreateOperatorSchema>

export const CreateOperatorForm = () => {
  const { t } = useTranslation()
  const { handleSuccess } = useRouteModal()

  const form = useForm<CreateOperatorFormValues>({
    defaultValues: {
      email: "",
      password: "",
      first_name: "",
      last_name: "",
      phone: "",
      age: undefined,
      gender: "",
      location: "",
      dob: "",
      instagram: "",
      facebook: "",
    },
    resolver: zodResolver(CreateOperatorSchema),
  })

  const { mutateAsync, isPending } = useCreateOperator()

  const handleSubmit = form.handleSubmit(async (values) => {
    const { instagram, facebook, ...rest } = values

    const payload = {
      ...rest,
      socials: instagram || facebook ? { instagram, facebook } : undefined,
    }

    await mutateAsync(payload, {
      onSuccess: ({ operator }) => {
        toast.success(
          t("operators.createSuccess", `Operator "${operator.email}" created successfully`)
        )
        handleSuccess(`/operators/${operator.id}`)
      },
      onError: (error) => {
        toast.error(error.message)
      },
    })
  })

  return (
    <RouteFocusModal.Form form={form}>
      <KeyboundForm
        onSubmit={handleSubmit}
        className="flex h-full flex-col overflow-hidden"
      >
        <RouteFocusModal.Header />
        <RouteFocusModal.Body className="flex flex-1 flex-col overflow-y-auto">
          <div className="flex flex-1 flex-col items-center overflow-y-auto py-16">
            <div className="flex w-full max-w-[720px] flex-col gap-y-8 px-2">
              <div>
                <Heading>{t("operators.create", "Create Operator")}</Heading>
                <Text size="small" className="text-ui-fg-subtle">
                  {t(
                    "operators.createHint",
                    "Create a new operator account with login credentials."
                  )}
                </Text>
              </div>

              {/* Account Information */}
              <div className="flex flex-col gap-y-4">
                <Heading level="h2">
                  {t("operators.accountInfo", "Account Information")}
                </Heading>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Form.Field
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <Form.Item>
                        <Form.Label>{t("fields.email", "Email")} *</Form.Label>
                        <Form.Control>
                          <Input {...field} type="email" />
                        </Form.Control>
                        <Form.ErrorMessage />
                      </Form.Item>
                    )}
                  />
                  <Form.Field
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <Form.Item>
                        <Form.Label>{t("fields.password", "Password")} *</Form.Label>
                        <Form.Control>
                          <Input {...field} type="password" />
                        </Form.Control>
                        <Form.ErrorMessage />
                      </Form.Item>
                    )}
                  />
                </div>
              </div>

              {/* Personal Information */}
              <div className="flex flex-col gap-y-4">
                <Heading level="h2">
                  {t("operators.personalInfo", "Personal Information")}
                </Heading>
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
                  <Form.Field
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <Form.Item>
                        <Form.Label>{t("fields.age", "Age")}</Form.Label>
                        <Form.Control>
                          <Input {...field} type="number" />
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
                      <Form.Item className="md:col-span-2">
                        <Form.Label>{t("fields.location", "Location")}</Form.Label>
                        <Form.Control>
                          <Input {...field} />
                        </Form.Control>
                        <Form.ErrorMessage />
                      </Form.Item>
                    )}
                  />
                </div>
              </div>

              {/* Social Media */}
              <div className="flex flex-col gap-y-4">
                <Heading level="h2">
                  {t("operators.socialMedia", "Social Media")}
                </Heading>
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
              </div>
            </div>
          </div>
        </RouteFocusModal.Body>
        <RouteFocusModal.Footer>
          <div className="flex items-center justify-end gap-x-2">
            <RouteFocusModal.Close asChild>
              <Button size="small" variant="secondary">
                {t("actions.cancel", "Cancel")}
              </Button>
            </RouteFocusModal.Close>
            <Button size="small" type="submit" isLoading={isPending}>
              {t("actions.create", "Create")}
            </Button>
          </div>
        </RouteFocusModal.Footer>
      </KeyboundForm>
    </RouteFocusModal.Form>
  )
}
