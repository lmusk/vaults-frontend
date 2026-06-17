export type StatementRowType = {
  id: string
  date: Date
  valueDate: Date
  trxDesp1: string
  trxDesp2: string
  statementType: string
  uetrReference: string
  transactionId?: string
  clientVANumber: string
  debit: number | null
  credit: number | null
  runningBalance: number | null
  bankDetail: string
  // openingBalance: number | null
  // ledgerBalance: number | null
  // availableBalance: number | null
  "vaults-va"?:any
  "bank_id"?:any
  "org_userid"?:any
  billing_id? :any
  subtrx_id?: string
}

export type getStatementParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createStatementParams = {
  params: {
    date?: Date | null
    valueDate?: Date | null
    trxDesp1: string
    trxDesp2: string
    debit: number|null
    credit: number|null
    runningBalance: number|null
    bankDetail: string
    // openingBalance: number|null
    // ledgerBalance: number|null
    // availableBalance: number|null,
    statementType: string
    uetrReference: string
    clientVANumber: string
  }
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type updateStatementParams = {
  params: StatementRowType
  pagination: {
    page: number
    pageSize: number
  }
  query: {}
}

export type deleteStatementParams = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
  query: {}
}

export type processStatementParams = {
  billing_id: string
  master_id: string
  // pagination: {
  //   page: number
  //   pageSize: number
  // }
  // query: {}
}
