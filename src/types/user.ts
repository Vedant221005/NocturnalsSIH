export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'user' | 'admin'
  verificationStatus: 'pending' | 'verified' | 'rejected'
  joinedDate: string
  projectsCreated: number
  treesPlanted: number
  credits: number
  verificationDetails?: {
    documentType: 'national_id' | 'passport' | 'drivers_license'
    documentNumber: string
    documentExpiry: string
    submittedDate: string
    verifiedDate?: string
    rejectionReason?: string
  }
}

export interface UserTableItem extends Pick<User, 
  'id' | 
  'name' | 
  'email' | 
  'avatar' | 
  'verificationStatus' | 
  'joinedDate'
> {
  actions?: boolean
}