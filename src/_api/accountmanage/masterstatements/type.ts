export type MasterStatementRowType = {
  id?: string
  date: Date | null;
  valueDate: Date | null;
  trxDesp1: string;
  trxDesp2: string;
  order_id?: number;
  transactionId?: string;
  credit: Number;
  debit: Number;
  runningBalance?: Number;
  amount?: Number
  va_account_name?: String;
  va_account_number?: String;
  va_accountid?: any
  remarks: String;
  remitting_party_name: String;
  customer_uetr: String;
  customer_reference: String;
  transaction_reference: String;
  typeof_transaction: String;
  processedstatus?: String
  processedby?: any
  processedDate?: String
  typeof_transactionid?: any
  isupdated?: boolean
  no?: String
  sn?: String
  name?: String
  accountNumber?: String
  typeoftransaction?: String
  wallet?: any
  flagged?: any
}

export type getStatementParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type changeFlaggedParams = {
  masterId: string
  reason: string
}

export type createStatementParams = {
  params: MasterStatementRowType
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createStatementParamsWithStablecoin = {
  id?: string
  date: Date | null
  runningBalance?: number
  debit: number
  trxDesp2: string
  transaction_reference?: string
  va_accountid: string
  remitting_party_name: string
  trxDesp1: string
  credit: number
  to_accountid?: string
}

export type updateStatementParams = {
  params: MasterStatementRowType
  pagination: {
    page: number
    pageSize: number
  }
  query: {}
}

export type deleteStatementParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
  query: {}
}

export type processStatementParams = {
  billing_id: string
  master_id: string
  feetype?: string
  addfeetype?: string
  addvalue?: number
  nocommission?: boolean
  float?: number
  fixed?: number
  // pagination: {
  //   page: number
  //   pageSize: number
  // }
  // query: {}
}
