export interface Member {
  id: number
  name: string
  email: string
  role: 'USER' | 'ADMIN'
}

export interface CreateMemberRequest {
  name: string
  email: string
  password: string
}
