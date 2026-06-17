export type VAccountRowType = {
  id: string
  accountNumber: string
  name: string
  bank: string
  swift: string
  bankAddress: string
  currency: any
  createdAt?: Date
  groupType: string
  customerType: string
  bankBalance: number | null
  "vaults-va"?:any
}

export type getVAccountParams = {
  pagination: {
    page: number
    pageSize: number
  }
  query: {
    customerType: string
    accountNumber: string
    name: string
    bank: string
    swift: string
    currency: string
    bankAddress: string
    createdAtFrom: Date
    createdAtTo: Date
    AccountBalanceReconciliationStatus?:string
  }
}

export type createVAccountParams = {
  params: {
    accountNumber: string
    name: string
    bank: string
    swift: string
    bankAddress: string
    currency: any
    groupType: string
    customerType: string
    bankBalance: number | null
    AccountBalanceReconciliationStatus?:string
  }
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateVAccountParams = {
  params: VAccountRowType
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteVAccountParams = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
}
