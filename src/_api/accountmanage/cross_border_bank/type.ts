export type Row_crossBorderAccountParams = {
  remittance_code: string
  account_number: string
  bank_name: string
  swift_code: string
  bank_address: string
  holder_name: string
  currency: any
  customerType: string
  groupType: string
  balance: number | null
  AccountBalanceReconciliationStatus:string
  mobilenumber: string
  country_code: string
  createdAt?: string
  updatedAt?: string
  _id?: string
  remittance_secretkey?: string
  remittance_apikey?: string
}

export type get_crossBorderAccountParams = {
  pagination: {
    page: number
    pageSize: number
  }
  query: {

  }
}

export type create_crossBorderAccountParams = {
  params: Row_crossBorderAccountParams
  pagination: {
    page: number
    pageSize: number
  }
}

export type update_crossBorderAccountParams = {
  params: Row_crossBorderAccountParams
  pagination: {
    page: number
    pageSize: number
  }
}

export type delete_crossBorderAccountParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
