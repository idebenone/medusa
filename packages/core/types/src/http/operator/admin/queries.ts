import { OperatorMap } from "../../../dal"
import { FindParams, SelectParams } from "../../common"

export interface AdminOperatorListParams extends FindParams {
  /**
   * Query or keywords to search the operator's searchable fields.
   */
  q?: string
  /**
   * Filter by operator ID(s).
   */
  id?: string | string[]
  /**
   * Filter by email(s).
   */
  email?: string | null
  /**
   * Filter by first name(s).
   */
  first_name?: string | null
  /**
   * Filter by last name(s).
   */
  last_name?: string | null
  /**
   * Filter by location(s).
   */
  location?: string | null
  /**
   * Filter by gender(s).
   */
  gender?: string | null
  /**
   * Filter by the date the operator was created.
   */
  created_at?: OperatorMap<string>
  /**
   * Filter by the date the operator was updated.
   */
  updated_at?: OperatorMap<string>
  /**
   * Filter by the date the operator was deleted.
   */
  deleted_at?: OperatorMap<string>
}

export interface AdminOperatorParams extends SelectParams {}
