import { OperatorMap } from "../../../dal"
import { BaseCollectionListParams, BaseCollectionParams } from "../common"

export interface AdminCollectionListParams extends BaseCollectionListParams {
  /**
   * Apply filters on the collection's deletion date.
   */
  deleted_at?: OperatorMap<string>
  /**
   * Filter by operator ID(s).
   */
  operator_id?: string | string[] | null
}
export interface AdminCollectionParams extends BaseCollectionParams {}
