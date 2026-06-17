export type BpayInfoType = {
  email: string
  Bemail: string
  lname: string
  lemail: string
  registerNum: string
  vatNum: string
  city: string
  pcode: string
  address1: string
  address2: string
  site: string
  createdAt?: string
  invoiceNum?: string
  invoiceDate: string
  PrePayBalance: string
  totalInvoiceAmount: string
  amountCurType: string
  curPayDueDate: string
  nextPayDueDate: string
  payDate: string
  payMethod: string
  payStatus: string
  _id?: string
  username: string
}

export type CommissionInfoType = {
  master_id: any
  va_accountid: any
  typeof_transactionid: any
  percentage_fee: string
  fixed_fee: string
  total_fee: string
  feetype: any
}

export type updateBpayInfoParams = {
  BpayInfo: {
    lname: string
    lemail: string
    registerNum: string
    vatNum: string
    city: string
    pcode: string
    address1: string
    address2: string
    site: string
    invoiceNum: string
    invoiceDate: string
    PrePayBalance: string
    totalInvoiceAmount: string
    amountCurType: string
    curPayDueDate: string
    nextPayDueDate: string
    payDate: string
    payMethod: string
    payStatus: string
    _id?: string
    email: string
    username: string
  }
  pagenation: {
    page: number
    pageSize: number
  }
}
