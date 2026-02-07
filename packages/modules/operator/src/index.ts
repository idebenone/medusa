import { OperatorModuleService } from "@services"
import { Module, Modules } from "@medusajs/framework/utils"

export const OPERATOR_MODULE = Modules.OPERATOR

export default Module(Modules.OPERATOR, {
  service: OperatorModuleService,
})
