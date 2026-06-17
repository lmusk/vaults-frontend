export type AccountPOBOROWTYPE = {
  from: any | string
  to: any | string
  amount: number
  currency: any | string
  purpose_transfer: string
  uetr_reference_id: string
  id?:string
}

export type Column_AccountPOBOTYPE = {
  from: any | string
  to: any | string
  amount: number
  currency: any | string
  purpose_transfer: string
  uetr_reference_id: string
  status: string
  createdAt?: Date
  updatedAt?: Date
  id?: string
}

export type getStatementPOBOParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createStatementPOBOParams = {
  params: AccountPOBOROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateStatementPOBOParams = {
  params: AccountPOBOROWTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteStatementPOBOParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
