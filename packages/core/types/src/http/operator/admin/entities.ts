/**
 * The social media links for an operator.
 */
export interface AdminOperatorSocials {
  /**
   * The Instagram handle/URL.
   */
  instagram?: string | null
  /**
   * The Facebook handle/URL.
   */
  facebook?: string | null
}

export interface AdminOperator {
  /**
   * The operator's ID.
   */
  id: string
  /**
   * The operator's email.
   */
  email: string
  /**
   * The operator's first name.
   */
  first_name: string | null
  /**
   * The operator's last name.
   */
  last_name: string | null
  /**
   * The URL of the operator's avatar image.
   */
  avatar_url: string | null
  /**
   * Custom key-value pairs that can be added to the operator.
   */
  metadata: Record<string, unknown> | null
  /**
   * The operator's age.
   */
  age: number | null
  /**
   * The operator's phone number.
   */
  phone: string | null
  /**
   * The operator's social media links.
   */
  socials: AdminOperatorSocials | null
  /**
   * The operator's gender.
   */
  gender: string | null
  /**
   * The operator's date of birth.
   */
  dob: string | null
  /**
   * The operator's location.
   */
  location: string | null
  /**
   * The date the operator was created.
   */
  created_at: string
  /**
   * The date the operator was updated.
   */
  updated_at: string
  /**
   * The date the operator was deleted.
   */
  deleted_at: string | null
}
