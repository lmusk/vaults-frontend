export type FlaggedTransactionROWTYPE = {
  currency: string
  total_amount: number
  clientLedger: string
  status: string
  from: string
}

export type Column_FlaggedTransactionROWTYPE = {
  total_amount: number
  currency: any | string
  from: any | string
  clientLedger: any | string
  status: string
  createdAt?: Date
  updatedAt?: Date
  id?: string
}

export type getflaggedTransactionParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createflaggedTransactionParams = {
  params: Column_FlaggedTransactionROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateflaggedTransactionParams = {
  params: Column_FlaggedTransactionROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteflaggedTransactionParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
