import { OperatorSocialsDTO } from "./common"

/**
 * The operator to be created.
 */
export interface CreateOperatorDTO {
  /**
   * The email of the operator.
   */
  email: string

  /**
   * The first name of the operator.
   */
  first_name?: string | null

  /**
   * The last name of the operator.
   */
  last_name?: string | null

  /**
   * The avatar URL of the operator.
   */
  avatar_url?: string | null

  /**
   * Holds custom data in key-value pairs.
   */
  metadata?: Record<string, unknown> | null

  /**
   * The age of the operator.
   */
  age?: number | null

  /**
   * The phone number of the operator.
   */
  phone?: string | null

  /**
   * The social media links of the operator.
   */
  socials?: OperatorSocialsDTO | null

  /**
   * The gender of the operator.
   */
  gender?: string | null

  /**
   * The date of birth of the operator.
   */
  dob?: Date | null

  /**
   * The location of the operator.
   */
  location?: string | null
}

/**
 * The attributes to update in the operator.
 */
export interface UpdateOperatorDTO
  extends Partial<Omit<CreateOperatorDTO, "email">> {
  /**
   * The ID of the operator.
   */
  id: string
}
