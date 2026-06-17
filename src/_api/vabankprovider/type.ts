export type bankproviderTYPE = {
  provider_name: string
  currency: string
  prefix: number
  subfix: number
  bank_name: string
  swift_code: string
  beneficiary_bank: string
  beneficiary_swift_code: string
  bank_address: string
  // org_userid:string
  provider_nickname: string
  correspondent_bank: string
  correspondent_swift: string
  branch: string
}

export type Column_bankproviderTYPE = {
  provider_name: string
  currency: any
  prefix: number
  subfix: number
  bank_name: string
  swift_code: string
  beneficiary_bank: string
  beneficiary_swift_code: string
  bank_address: string
  // org_userid:any
  provider_nickname: string
  correspondent_bank: string
  correspondent_swift: string
  branch: string
  createdAt?: Date
  updatedAt?: Date
  id?: string
}

export type getBankproviderParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createBankproviderParams = {
  params: Column_bankproviderTYPE
  pagination: {
    page: number
    pageSize: number
  },
  query: {}

}

export type updateBankproviderParams = {
  params: Column_bankproviderTYPE
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type deleteBankproviderParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}
