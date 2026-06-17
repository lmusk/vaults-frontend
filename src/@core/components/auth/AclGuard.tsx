// ** React Imports
import { ReactNode, useEffect } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// ** Util Import
import getHomeRoute from 'src/layouts/components/acl/getHomeRoute'

interface AclGuardProps {
  children: ReactNode
  authGuard?: boolean
}

const AclGuard = (props: AclGuardProps) => {
  // ** Props
  const { children, authGuard = true } = props

  // ** Hooks
  // const auth = useAuth()
  const { user, menuItems} = useAuth()
  const router = useRouter()
  // ** Vars
  useEffect(() => {
    if (user && router.route === '/') {
      const homeRoute = getHomeRoute()
      router.replace(homeRoute)
    }
  }, [user, router, menuItems])

  // If guest guard or no guard is true or any error page
  if (router.route === '/404' || router.route === '/500' || !authGuard) {
    return <>{children}</>
  }
  return <>{children}</>
}

export default AclGuard
