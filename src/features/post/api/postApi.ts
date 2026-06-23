import axios from 'axios'
import { CreatePostRequest } from '../types'
import { API_BASE_URL } from '../../../shared/constants'

export const getPosts = () => axios.get(`${API_BASE_URL}/posts`)
export const getPost = (id: number) => axios.get(`${API_BASE_URL}/posts/${id}`)
export const createPost = (data: CreatePostRequest) => axios.post(`${API_BASE_URL}/posts`, data)
export const deletePost = (id: number) => axios.delete(`${API_BASE_URL}/posts/${id}`)
