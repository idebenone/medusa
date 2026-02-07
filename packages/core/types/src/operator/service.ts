import { CreateOperatorDTO, UpdateOperatorDTO } from "./mutations"
import { FilterableOperatorProps, OperatorDTO } from "./common"
import { RestoreReturn, SoftDeleteReturn } from "../dal"
import { Context } from "../shared-context"
import { FindConfig } from "../common"
import { IModuleService } from "../modules-sdk"

/**
 * The main service interface for the Operator Module.
 */
export interface IOperatorModuleService extends IModuleService {
  /**
   * This method retrieves an operator by its ID.
   *
   * @param {string} id - The ID of the operator.
   * @param {FindConfig<OperatorDTO>} config - The configurations determining how the operator is retrieved.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO>} The retrieved operator.
   *
   * @example
   * const operator = await operatorModuleService.retrieveOperator("op_123")
   */
  retrieveOperator(
    id: string,
    config?: FindConfig<OperatorDTO>,
    sharedContext?: Context
  ): Promise<OperatorDTO>

  /**
   * This method retrieves a paginated list of operators based on optional filters and configuration.
   *
   * @param {FilterableOperatorProps} filters - The filters to apply on the retrieved operators.
   * @param {FindConfig<OperatorDTO>} config - The configurations determining how the operator is retrieved.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO[]>} The list of operators.
   *
   * @example
   * const operators = await operatorModuleService.listOperators({
   *   id: ["op_123", "op_321"]
   * })
   */
  listOperators(
    filters?: FilterableOperatorProps,
    config?: FindConfig<OperatorDTO>,
    sharedContext?: Context
  ): Promise<OperatorDTO[]>

  /**
   * This method retrieves a paginated list of operators along with the total count.
   *
   * @param {FilterableOperatorProps} filters - The filters to apply on the retrieved operators.
   * @param {FindConfig<OperatorDTO>} config - The configurations determining how the operator is retrieved.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<[OperatorDTO[], number]>} The list of operators along with their total count.
   *
   * @example
   * const [operators, count] = await operatorModuleService.listAndCountOperators({
   *   id: ["op_123", "op_321"]
   * })
   */
  listAndCountOperators(
    filters?: FilterableOperatorProps,
    config?: FindConfig<OperatorDTO>,
    sharedContext?: Context
  ): Promise<[OperatorDTO[], number]>

  /**
   * This method creates operators.
   *
   * @param {CreateOperatorDTO[]} data - The operators to be created.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO[]>} The created operators.
   *
   * @example
   * const operators = await operatorModuleService.createOperators([
   *   { email: "operator@example.com" }
   * ])
   */
  createOperators(
    data: CreateOperatorDTO[],
    sharedContext?: Context
  ): Promise<OperatorDTO[]>

  /**
   * This method creates an operator.
   *
   * @param {CreateOperatorDTO} data - The operator to be created.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO>} The created operator.
   *
   * @example
   * const operator = await operatorModuleService.createOperators({
   *   email: "operator@example.com"
   * })
   */
  createOperators(
    data: CreateOperatorDTO,
    sharedContext?: Context
  ): Promise<OperatorDTO>

  /**
   * This method updates existing operators.
   *
   * @param {UpdateOperatorDTO[]} data - The attributes to update in the operators.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO[]>} The updated operators.
   *
   * @example
   * const operators = await operatorModuleService.updateOperators([
   *   { id: "op_123", first_name: "John" }
   * ])
   */
  updateOperators(
    data: UpdateOperatorDTO[],
    sharedContext?: Context
  ): Promise<OperatorDTO[]>

  /**
   * This method updates an existing operator.
   *
   * @param {UpdateOperatorDTO} data - The attributes to update in the operator.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<OperatorDTO>} The updated operator.
   *
   * @example
   * const operator = await operatorModuleService.updateOperators({
   *   id: "op_123",
   *   first_name: "John"
   * })
   */
  updateOperators(
    data: UpdateOperatorDTO,
    sharedContext?: Context
  ): Promise<OperatorDTO>

  /**
   * This method deletes operators by their IDs.
   *
   * @param {string[]} ids - The IDs of the operators.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<void>} Resolves when the operators are deleted successfully.
   *
   * @example
   * await operatorModuleService.deleteOperators(["op_123", "op_321"])
   */
  deleteOperators(ids: string[], sharedContext?: Context): Promise<void>

  /**
   * This method soft deletes operators by their IDs.
   *
   * @param {string[]} operatorIds - The IDs of operators to soft-delete.
   * @param {SoftDeleteReturn<TReturnableLinkableKeys>} config - An object that is used to specify an entity's related entities that should be soft-deleted.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<void | Record<TReturnableLinkableKeys, string[]>>} An object that includes the IDs of related records that were also soft deleted.
   *
   * @example
   * await operatorModuleService.softDeleteOperators(["op_123", "op_321"])
   */
  softDeleteOperators<TReturnableLinkableKeys extends string = string>(
    operatorIds: string[],
    config?: SoftDeleteReturn<TReturnableLinkableKeys>,
    sharedContext?: Context
  ): Promise<Record<TReturnableLinkableKeys, string[]> | void>

  /**
   * This method restores soft deleted operators by their IDs.
   *
   * @param {string[]} operatorIds - The IDs of operators to restore.
   * @param {RestoreReturn<TReturnableLinkableKeys>} config - Configurations determining which relations to restore.
   * @param {Context} sharedContext - A context used to share resources, such as transaction manager, between the application and the module.
   * @returns {Promise<void | Record<TReturnableLinkableKeys, string[]>>} An object that includes the IDs of related records that were restored.
   *
   * @example
   * await operatorModuleService.restoreOperators(["op_123", "op_321"])
   */
  restoreOperators<TReturnableLinkableKeys extends string = string>(
    operatorIds: string[],
    config?: RestoreReturn<TReturnableLinkableKeys>,
    sharedContext?: Context
  ): Promise<Record<TReturnableLinkableKeys, string[]> | void>
}
