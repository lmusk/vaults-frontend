export type FlaggedTransactionRowType = {
  id?: string
  date: Date | null;
  valueDate: Date | null;
  va_account_name?: String;
  va_account_number?: String;
  va_accountid?: any
  remarks: String;
  remitting_party_name: String;
  customer_uetr: String;
  customer_reference: String;
  transaction_reference: String;
  typeof_transaction: String;
  flagged_transactionid?: any
  name?: String
  accountNumber?: String
  typeoftransaction?: String
}

export type getFlaggedParams = {
  pagination:{
    page: number
    pageSize: number
  }
}