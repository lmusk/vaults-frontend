export type ClientLedgerStatementRowType = {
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
  sn: string
  trxDesp2: string
  processedstatus: string
  invoice_filename: string
  fixed_fee?: number
  percentage_fee?: number
  total_fee?: number,
  openingBalance?: string,
  accountBalance?: string,
  commission?: string,
  master_id?: string
}

export type getClientLedgerStatementParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {},
  status?: boolean
}
