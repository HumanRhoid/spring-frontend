import { useState, useEffect } from 'react'
import { getPosts } from '../api/postApi'
import { Post } from '../types'

export function usePost() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getPosts()
      .then(res => setPosts(res.data))
      .finally(() => setLoading(false))
  }, [])

  return { posts, loading }
}
