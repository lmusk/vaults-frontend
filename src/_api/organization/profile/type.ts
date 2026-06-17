export type ProfilePriceRowType = {
  id?: string
  name: string
  currency: any
  percentFee_sell: number
  fixedFee_sell: number
  percentFee_buy: number
  fixedFee_buy: number
  description: string
  pspName?: string
  endeavor_name: any
}

export type getProfilePriceParams = {
  pagination: {
    page: number
    pageSize: number
  }
}

export type createProfilePriceParams = {
  data: ProfilePriceRowType
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateProfilePriceParams = {
  data: ProfilePriceRowType
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteProfilePriceParams = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
}
