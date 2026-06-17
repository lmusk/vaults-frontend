export type MasterOfflineTransactionROWTYPE = {
  exchange_rate: number
  from: string
  remarks: string
  status: string
  receive: string
  receive_currency: string
  receive_amt: number
}

export type Column_MasterOfflineTransactionROWTYPE = {
  exchange_rate: number
  from: string | any
  remarks: string
  status: string
  receive: string
  receive_currency: string | any
  receive_amt: number
  createdAt?: Date
  updatedAt?: Date
  id?: string
}

export type getMasterOfflineTransactionParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createMasterOfflineTransactionParams = {
  params: Column_MasterOfflineTransactionROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateMasterOfflineTransactionParams = {
  params: Column_MasterOfflineTransactionROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteMasterOfflineTransactionParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
