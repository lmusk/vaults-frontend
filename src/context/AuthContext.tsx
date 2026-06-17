// ** React Imports
import { createContext, useEffect, useState, ReactNode } from 'react'

// ** Next Import
import { useRouter } from 'next/router'

// ** Axios
import axios from 'src/_axios'

// ** Config
import authConfig from 'src/configs/auth'

// ** Types
import { AuthValuesType, checkTokenParams, ForgotPasswordParams, LoginParams, resetPasswordParams, UserDataType } from './types'
import { apidomain, expiredtime, ReqMethodsProps } from 'src/configs'
import { VerticalNavItemsType } from 'src/@core/layouts/types'
import { get_sidebars_byuser } from 'src/_api/sidebarmanage'
import io from 'socket.io-client'

// ** Defaults
const defaultProvider: AuthValuesType = {
  user: null,
  loading: true,
  setUser: () => null,
  setLoading: () => Boolean,
  login: () => Promise.resolve(),
  logout: () => Promise.resolve(),
  forgotpassword: () => Promise.resolve(),
  checkToken: () => Promise.resolve(),
  resetPassword: () => Promise.resolve(),
  menuItems: [],
  menulist: [],
  logo: '',
  socket: null,
  activeItem: null,
  setActiveItem: () => null,
}

const AuthContext = createContext(defaultProvider)

type Props = {
  children: ReactNode
}

const AuthProvider = ({ children }: Props) => {
  // ** States
  const [user, setUser] = useState<UserDataType | null>(defaultProvider.user)
  const [loading, setLoading] = useState<boolean>(defaultProvider.loading)
  const [menuItems, setMenuItems] = useState<VerticalNavItemsType>([])
  const [menulist, setMenuList] = useState<[]>([])
  const [logo, setLogo] = useState<string>('')
  const [socket, setSocket] = useState(null)
  const [activeItem, setActiveItem] = useState<any>({})

  // ** Hooks
  const router = useRouter()

  useEffect(() => {
    const initAuth = async (): Promise<void> => {
      const storedToken = window.localStorage.getItem(authConfig.storageTokenKeyName)!
      if (storedToken) {
        setLoading(true)
        const response = await axios(ReqMethodsProps.get, authConfig.meEndpoint, {})
        if (response.data) {
          setLoading(false)
          setUser({ ...response.data.user, isAllow: true })
          // await initRouter()
          // connect({ userid: response.data.user._id }, response.data.user)
        } else {
          setUser(null)
          window.localStorage.removeItem('user')
          window.localStorage.removeItem(authConfig.storageTokenKeyName)
          router.push('/login')
        }
        // .then(async response => {
        // })
        // .catch(() => {
        //   localStorage.removeItem('user')
        //   localStorage.removeItem('refreshToken')
        //   localStorage.removeItem('accessToken')
        //   setUser(null)
        //   setLoading(false)
        //   if (authConfig.onTokenExpiration === 'logout' && !router.pathname.includes('login')) {
        //     router.replace('/login')
        //   }
        // })
      } else {
        setLoading(false)
      }
    }
    initAuth()
    return () => cleanUp()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function cleanUp() {
    setSocket(null)
    window.document.removeEventListener('click', data => { })
    window.document.removeEventListener('mousemove', data => { })
  }
  const handleLogin = async (params: LoginParams) => {
    const rdata = await axios(ReqMethodsProps.post, authConfig.loginEndpoint, params)
    if (rdata.status) {
      if (rdata.data.user?.twostep) {
        setUser({ ...rdata.data.user, id: rdata.data.user._id, isAllow: false })
        router.push('/2fa')
      } else {
        params.rememberMe ? window.localStorage.setItem(authConfig.storageTokenKeyName, rdata.data.token) : null
        const returnUrl = router.query.returnUrl
        setUser({ ...rdata.data.user, isAllow: true })
        params.rememberMe ? window.localStorage.setItem('user', JSON.stringify(rdata.data.user)) : null
        const redirectURL = returnUrl && returnUrl !== '/' && returnUrl !== '/2fa/' ? returnUrl : '/'
        router.replace(redirectURL as string)
        // await initRouter()
        // connect({ userid: rdata.data.user._id }, rdata.data.user)
      }
    } else {
    }
  }

  const handleForgotPassword = async (params: ForgotPasswordParams) => {
    return await axios(ReqMethodsProps.post, authConfig.forgotpasswordEndpoint, params)
  }

  const handleCheckToken = async (params: checkTokenParams) => {
    return await axios(ReqMethodsProps.post, authConfig.checkTokenEndpoint, params)
  }

  const handleResetPassword = async (params: resetPasswordParams) => {
    return await axios(ReqMethodsProps.post, authConfig.resetPasswordEndpoint, params)
  }

  const handleLogout = () => {
    setUser(null)
    window.localStorage.removeItem('user')
    window.localStorage.removeItem(authConfig.storageTokenKeyName)
    router.push('/login')
  }

  useEffect(() => {
    if (user && user._id && user.isAllow) {
      initRouter()
      if (user.is_kyc_completed || user.permissionId?.title == "superadmin") {
      } else {
        // router.replace('/profile/idverification')
      }
      connect({ userid: user._id }, user)
    }
  }, [user])

  const initRouter = async () => {
    const rdata = await get_sidebars_byuser()
    if (rdata.status) {
      setMenuItems(rdata.data.sidebars)
      setMenuList(rdata.data.list)
      setLogo(rdata.data.logo)
    }
  }
  const connect = (query: { userid: string }, user: any) => {
    const socket: any = io(apidomain as string, {
      transports: ['websocket'],
      upgrade: false,
      query: query
    })
    setSocket(socket)
    registerCallbacks(socket, user)
    return
  }

  const registerCallbacks = (socket: any, user: any) => {
    socket.on('logout', (rdata: any) => {
      if (rdata[user.email]) {
        handleLogout()
        // setUser(rdata[user._id])
      }
    })
    window.document.addEventListener('mousemove', () => {
      localStorage.setItem('lastActvity', new Date().toString())
    })
    window.document.addEventListener('click', () => {
      localStorage.setItem('lastActvity', new Date().toString())
    })
    let timeInterval = setInterval(() => {
      let lastAcivity = localStorage.getItem('lastActvity')
      var diffMs = Math.abs(new Date(lastAcivity as string).valueOf() - new Date().valueOf()) // milliseconds between now & last activity
      var seconds = Math.floor(diffMs / 1000)
      var minute = Math.floor(seconds / 60)
      // console.log(seconds + ' sec and ' + minute + ' min since last activity')
      // console.log(expiredtime)
      if (minute === Number(expiredtime)) {
        clearInterval(timeInterval)
        handleLogout()
        // fake_session()
        // window.location.assign(getURL())
        console.log('No activity from last 2 minutes... Logging Out')
        //code for logout or anything...
      }
    }, 1000)
  }

  const values = {
    user,
    loading,
    setUser,
    setLoading,
    login: handleLogin,
    logout: handleLogout,
    forgotpassword: handleForgotPassword,
    checkToken: handleCheckToken,
    resetPassword: handleResetPassword,
    menuItems,
    menulist,
    logo,
    socket,
    setActiveItem,
    activeItem
  }

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>
}

export { AuthContext, AuthProvider }
