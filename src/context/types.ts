import { VerticalNavItemsType } from "src/@core/layouts/types"

export type ErrCallbackType = (err: { [key: string]: string }) => void

export type LoginParams = {
  email: string
  password: string
  rememberMe?: boolean
}

export type ForgotPasswordParams = {
  email: string
  timezone: string
}

export type checkTokenParams = {
  token: string
  userId: string
}

export type resetPasswordParams = {
  token: string
  userId: string
  newPassword: string
  timezone: string
}

export type UserDataType = {
  id: number
  _id: string
  role: string
  email: string
  fullName: string
  username: string
  password: string
  avatar?: string | null
  groupType?: string | null
  isExpiredPassword?: boolean
  twostep?: boolean
  image?: string
  // username: string
  // email: string
  firstname: string
  lastname: string
  middlename: string
  dateofbirth: string
  gender: string
  address1: string
  address2: string
  door_building_num: string
  postal_code: string
  country_code: string
  country_state_name: string
  city_name: string
  // nationality_code: string
  mobilenumber: string
  permissionId?: any
  isChecker: boolean
  isAllow: boolean
  is_kyc_completed: boolean
}

export type AuthValuesType = {
  loading: boolean
  logout: () => void
  user: UserDataType | null
  setLoading: (value: boolean) => void
  setUser: (value: UserDataType | null) => void
  login: (params: LoginParams, errorCallback?: ErrCallbackType) => void
  forgotpassword: (params: ForgotPasswordParams, errorCallback?: ErrCallbackType) => void
  checkToken: (params: checkTokenParams, errorCallback?: ErrCallbackType) => void
  resetPassword: (params: resetPasswordParams, errorCallback?: ErrCallbackType) => void
  menuItems: VerticalNavItemsType
  menulist: []
  logo: string
  socket: null
  activeItem: null
  setActiveItem: (value: any) => void

}

export type LoadinValueType = {
  loading: boolean
  setLoading: (value: boolean) => void
}
