import { BaseFilterable } from "../dal"

/**
 * The social media links for an operator.
 */
export interface OperatorSocialsDTO {
  /**
   * The Instagram handle/URL.
   */
  instagram?: string | null

  /**
   * The Facebook handle/URL.
   */
  facebook?: string | null
}

/**
 * The operator details.
 */
export interface OperatorDTO {
  /**
   * The ID of the operator.
   */
  id: string

  /**
   * The email of the operator.
   */
  email: string

  /**
   * The first name of the operator.
   */
  first_name: string | null

  /**
   * The last name of the operator.
   */
  last_name: string | null

  /**
   * The avatar URL of the operator.
   */
  avatar_url: string | null

  /**
   * Holds custom data in key-value pairs.
   */
  metadata: Record<string, unknown> | null

  /**
   * The age of the operator.
   */
  age: number | null

  /**
   * The phone number of the operator.
   */
  phone: string | null

  /**
   * The social media links of the operator.
   */
  socials: OperatorSocialsDTO | null

  /**
   * The gender of the operator.
   */
  gender: string | null

  /**
   * The date of birth of the operator.
   */
  dob: Date | null

  /**
   * The location of the operator.
   */
  location: string | null

  /**
   * The creation date of the operator.
   */
  created_at: Date

  /**
   * The updated date of the operator.
   */
  updated_at: Date

  /**
   * The deletion date of the operator.
   */
  deleted_at: Date | null
}

/**
 * The filters to apply on the retrieved operators.
 */
export interface FilterableOperatorProps
  extends BaseFilterable<FilterableOperatorProps> {
  /**
   * Find operators by name or email through this search term.
   */
  q?: string

  /**
   * The IDs to filter operators by.
   */
  id?: string | string[]

  /**
   * Filter operators by their email.
   */
  email?: string | string[]

  /**
   * Filter operators by their first name.
   */
  first_name?: string | string[]

  /**
   * Filter operators by their last name.
   */
  last_name?: string | string[]

  /**
   * Filter operators by their location.
   */
  location?: string | string[]

  /**
   * Filter operators by their gender.
   */
  gender?: string | string[]
}
