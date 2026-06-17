import { useContext } from 'react'
import { AuthContext } from 'src/context/AuthContext'
import { LoadingContext } from 'src/context/LoadingContext'

export const useAuth = () => useContext(AuthContext)
export const useLoading = () => useContext(LoadingContext)
