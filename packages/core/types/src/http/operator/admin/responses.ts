import { DeleteResponse, PaginatedResponse } from "../../common"
import { AdminOperator } from "./entities"

export interface AdminOperatorResponse {
  /**
   * The operator's details.
   */
  operator: AdminOperator
}

export interface AdminOperatorListResponse
  extends PaginatedResponse<{
    /**
     * The list of operators.
     */
    operators: AdminOperator[]
  }> {}

export interface AdminOperatorDeleteResponse
  extends DeleteResponse<"operator"> {}
