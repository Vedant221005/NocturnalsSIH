export interface AdminStats {
  accepted: number
  rejected: number
  pending: number
}

export interface AdminAction {
  adminId: string
  action: 'accept' | 'reject' | null
  timestamp: string
}
