export interface Post {
  id: number
  title: string
  content: string
  memberId: number
  viewCount: number
}

export interface CreatePostRequest {
  title: string
  content: string
  memberId: number
}
