export type DataCenterRowType = {
  location: string
  icon: string
  id?: string
}

export type getLocationParams = {
  query?: {
    email: string
  }
  pagination?: {
    page: number
    pageSize: number
  }
}

export type createLocationParams = {
  data: DataCenterRowType
  pagination: {
    page: number
    pageSize: number
  }
}
export type deleteLocationParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
export type editLocationParams = {
  data: DataCenterRowType
  pagination: {
    page: number
    pageSize: number
  }
}

export type P2PConf = {
  publickey: string
  privatekey: string
  callbackurl: string
  returnurl: string
  launchurl: string
}
