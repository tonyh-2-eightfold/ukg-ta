/** Current user profile for the app. */
export interface CurrentUser {
  name: string
  title: string
  company: string
  initial: string
  email?: string
}

export const currentUser: CurrentUser = {
  name: 'Jane Doe',
  title: 'Senior Recruiter',
  company: 'Acme Inc.',
  initial: 'JD',
  email: 'jane.doe@acme.com',
}
