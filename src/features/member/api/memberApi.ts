import axios from 'axios'
import { CreateMemberRequest } from '../types'
import { API_BASE_URL } from '../../../shared/constants'

export const getMembers = () => axios.get(`${API_BASE_URL}/members`)
export const getMember = (id: number) => axios.get(`${API_BASE_URL}/members/${id}`)
export const createMember = (data: CreateMemberRequest) => axios.post(`${API_BASE_URL}/members`, data)
export const deleteMember = (id: number) => axios.delete(`${API_BASE_URL}/members/${id}`)
