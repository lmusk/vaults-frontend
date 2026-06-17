export type BalanceHistoryROWTYPE = {
  id: string
  runningBalance: Number
  debit: Number
  credit: Number
  subtrx_id: string
  value: string
  feetype: string
  postfix: string
  date: string
  valueDate: string
  remitting_party_name: string
  customer_reference: string
  transaction_reference: string
  customer_uetr: string
  transactionId: string
  name: string
  accountNumber: string
  typeoftransaction: string
  billing_id_name: string

}

export type Column_BalanceHistoryROWTYPE = {
  id: string
  runningBalance: Number
  debit: Number
  credit: Number
  subtrx_id: string
  value: string
  feetype: string
  postfix: string
  date: Date | null
  valueDate: Date | null
  remitting_party_name: string
  customer_reference: string
  transaction_reference: string
  customer_uetr: string
  transactionId: string
  name: string
  accountNumber: string
  typeoftransaction: string
  billing_id_name: string
  accountbalance?: number
}

export type getBalanceHistoryParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

