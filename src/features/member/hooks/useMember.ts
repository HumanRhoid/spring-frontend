import { useState, useEffect } from 'react'
import { getMembers } from '../api/memberApi'
import { Member } from '../types'

export function useMember() {
  const [members, setMembers] = useState<Member[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    getMembers()
      .then(res => setMembers(res.data))
      .finally(() => setLoading(false))
  }, [])

  return { members, loading }
}
