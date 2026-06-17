// ** React Imports
import { ReactNode, ReactElement, useEffect } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Hooks Import
import { useAuth } from 'src/hooks/useAuth'
import getHomeRoute from 'src/layouts/components/acl/getHomeRoute'
import { isAllowed } from 'src/configs'

interface AuthGuardProps {
  children: ReactNode
  fallback: ReactElement | null
}

const AuthGuard = (props: AuthGuardProps) => {
  const { children, fallback } = props
  const { user, menuItems, loading, menulist} = useAuth()
  const router = useRouter()

  useEffect(
    () => {
      if (!router.isReady) {
        return
      }
      if (user === null && !window.localStorage.getItem('user')) {
        if (router.asPath !== '/') {
          router.replace({
            pathname: '/login',
            query: { returnUrl: router.asPath }
          })
        } else {
          router.replace('/login')
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.route, user, menuItems]
  )

  if (router.route === "/2fa" && user) {

  } else {
    if (loading || user === null || menuItems.length === 0) {
      return fallback
    }
  }

  if (!menulist.find((menuItem:any) => (menuItem.navLink.indexOf(router.route) > -1))) {
    if (!isAllowed(router.route)) {
      const homeRoute = getHomeRoute()
      router.replace(homeRoute)
    } 
  }

  return <>{children}</>
}

export default AuthGuard
