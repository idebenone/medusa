import { AdminOperatorSocials } from "./entities"

export interface AdminCreateOperator {
  /**
   * The operator's email.
   */
  email: string
  /**
   * The operator's password for authentication.
   */
  password: string
  /**
   * The operator's first name.
   */
  first_name?: string | null
  /**
   * The operator's last name.
   */
  last_name?: string | null
  /**
   * The URL of the operator's avatar image.
   */
  avatar_url?: string | null
  /**
   * Custom key-value pairs that can be added to the operator.
   */
  metadata?: Record<string, unknown> | null
  /**
   * The operator's age.
   */
  age?: number | null
  /**
   * The operator's phone number.
   */
  phone?: string | null
  /**
   * The operator's social media links.
   */
  socials?: AdminOperatorSocials | null
  /**
   * The operator's gender.
   */
  gender?: string | null
  /**
   * The operator's date of birth.
   */
  dob?: string | null
  /**
   * The operator's location.
   */
  location?: string | null
}

export interface AdminUpdateOperator {
  /**
   * The operator's first name.
   */
  first_name?: string | null
  /**
   * The operator's last name.
   */
  last_name?: string | null
  /**
   * The URL of the operator's avatar image.
   */
  avatar_url?: string | null
  /**
   * Custom key-value pairs that can be added to the operator.
   */
  metadata?: Record<string, unknown> | null
  /**
   * The operator's age.
   */
  age?: number | null
  /**
   * The operator's phone number.
   */
  phone?: string | null
  /**
   * The operator's social media links.
   */
  socials?: AdminOperatorSocials | null
  /**
   * The operator's gender.
   */
  gender?: string | null
  /**
   * The operator's date of birth.
   */
  dob?: string | null
  /**
   * The operator's location.
   */
  location?: string | null
}
