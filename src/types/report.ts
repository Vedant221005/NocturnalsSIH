export interface Report {
  id: string
  reporter: {
    id: string
    name: string
    avatar: string
  }
  target: {
    id: string
    name: string
    type: 'NGO' | 'User' | 'Project'
    avatar?: string
  }
  projectDetails: {
    title: string
    description: string
    location: string
    treesPlanted: number
    credits: number
  }
  reason: string
  status: 'pending' | 'accepted' | 'rejected'
  adminActions: {
    adminId: string
    action: 'accept' | 'reject' | null
    timestamp: string
  }[]
  createdAt: string
}

export interface ReportFormData {
  reason: string
  targetId: string
  projectId: string
}