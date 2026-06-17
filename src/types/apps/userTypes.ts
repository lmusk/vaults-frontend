import { DateType } from 'src/types/forms/reactDatepickerTypes'
export type UserRowType = {
  selected_client?: string
  username: string
  email: string
  password?: string
  firstname: string
  lastname: string
  middlename: string
  dateofbirth: Date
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
  status: string
  positiontaking: number
  joinDevice: string
  createdby?: string
  permissionId?: any
  billing_id?:any
  orguser_id?: any
  group_id?: any
  commission: number
  customerType: string
  groupType: string
  bankAccount: any
  countryCode?: string
  createdAt?: string
  id: number
  _id: string
  twostep: boolean
  isChecker: boolean
  is_kyc_completed?: boolean
  registnumber?: string
}

export type createUserParams = {
  user: {
    username: string
    email: string
    password?: string
    firstname: string
    lastname: string
    mobilenumber: string
    status: string
    positiontaking: number
    permissionId: string
    commission: number
    customerType: string
    groupType: string
    bankAccount: string
  }
  pagenation: {
    page: number
    pageSize: number
  },
  query: {}
}

export type getUsersParams = {
  customerType?: string
  pagenation: {
    page: number
    pageSize: number
  }
  query?: {
    username: string
    id: string
    firstname: string
    lastname: string
    status: string
    email: string
    mobilenumber: string
    createdAtFrom: DateType
    createdAtTo: DateType
  }
}

export type updateUserParams = {
  user: {
    username: string
    email: string
    password?: string
    firstname: string
    lastname: string
    mobilenumber: string
    status: string
    positiontaking: number
    permissionId: string
    commission: number
    _id: string
    customerType: string
    groupType: string
    bankAccount: string
    middlename?: string
    dateofbirth: Date
    gender?: string
    address1: string
    address2: string
    door_building_num: string
    postal_code: string
    country_code: string
    country_state_name: string
    city_name: string
    // nationality_code: string
  }
  pagenation: {
    page: number
    pageSize: number
  }
  query: {}

}

export type deleteUserParams = {
  _id: string
  pagenation: {
    page: number
    pageSize: number
  }
  query: {}
}

export type EnableUserParams = {
  _id: string
  query: {}
  pagenation: {
    page: number
    pageSize: number
  }
  twostep: boolean
}

export type CheckerStatusUserParams = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
  query: {}

}

export type resetUserPassParams = {
  _id: string
  password: string
}

export type resetUserExpDatePassParams = {
  _id: string
  password_expired_at: Date
}

export type isCurrentPasswordParams = {
  password: string
}

export type createIbanGroupParams = {
  param: {
    name: string
  }
  pagination: {
    page: number
    pageSize: number
  }
}

export type createIbanMappingParams = {
  param: {
    playerId: string
    groupId: string
  }
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteIbanGroupParams = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
}
