export type VAccountRowType_va = {
  id: string
  accountNumber: string
  name: string
  currency: any
  createdAt?: Date
  groupType: string
  customerType: string
  // bankBalance: number | null
  AccountBalanceReconciliationStatus: string
  VATYPE: string
  org_userid: string
  bankpd_id: string
  isBusiness?: boolean
  status?: boolean
  remittance_code?: string
  remittance_apikey?: string
  remittance_secretkey?: string
  mobilenumber?: string
  country_code?: string
  orgusers?:any
}

export type VAccountColumnType_va = {
  id: string
  accountNumber: string
  name: string
  bank: string
  swift: string
  bankAddress: string
  currency: string
  createdAt?: Date
  groupType: string
  customerType: string
  bankBalance: number | null
  AccountBalanceReconciliationStatus: string
  VATYPE: string
  bankpdcountry: string
  bankpdname: string
  orgemail: string
  org_userid: string
  bankpd_id: string
  currency_id: string
  orgid: string
  orgname?: string
  balance: number
  last_balance: number
  updated_balance: number
  branch: string
  correspondent_swift: string
  correspondent_bank: string
  status: boolean
  remittance_code?: string
  remittance_apikey?: string
  remittance_secretkey?: string
  mobilenumber?: string
  country_code?: string
  org_customerid?:string
  orgcustomerid?:string
  orgcustomeremail?:string
  orgusers?:any
  vaBalance?: number
}

export type VAccountColumnType_va_Report = {
  status: boolean,
  accountNumber: string,
  name: string,
  org_userid: any,
  VATYPE: string,
  bankpd_id: any,
  vaBalance: string,
  Q12024: number,
  Q22024: number,
  Q32024: number,
  Q42024: number,
  Q12025: number,
  Q22025: number,
  Q32025: number,
  Q42025: number,
}

export type queryProps = {
  customerType: string
  accountNumber: string
  name: string
  bank: string
  swift: string
  currency: string
  bankAddress: string
  createdAtFrom: Date
  createdAtTo: Date
  AccountBalanceReconciliationStatus: string
  VATYPE: string
  orgid: string,

}
export type getVAccountParams_va = {
  pagination: {
    page: number
    pageSize: number
  }
  query: queryProps
}

export type getVAccountParams_va_report = {
  pagination: {
    page: number
    pageSize: number
  }
  query: any
}

export type createVAccountParams_va = {
  params: {
    accountNumber: string
    name: string
    currency: any
    groupType: string
    customerType: string
    // bankBalance: number | null
    AccountBalanceReconciliationStatus: string
    VATYPE: string
    org_userid: string
    bankpd_id: string
    isBusiness?: boolean
    remittance_code?: string
    remittance_apikey?: string
    remittance_secretkey?: string
    mobilenumber?: string
    country_code?: string
  }
  pagination: {
    page: number
    pageSize: number
  }
  query: queryProps
}

export type updateVAccountParams_va = {
  params: VAccountRowType_va
  pagination: {
    page: number
    pageSize: number
  }
  query: queryProps

}

export type deleteVAccountParams_va = {
  _id: string
  pagination: {
    page: number
    pageSize: number
  }
  query: queryProps

}


export type updatebalanceVAccountParams_va = {
  _id: string
  balance: number
  pagination: {
    page: number
    pageSize: number
  }
  query: queryProps
}


export type getAccountNumberParams = {
  min: number
  max: number
  prefix: number
}

export type validateAccountNumberParams = {
  accountnumber: string
}
