export type AccountPOBOTYPE = {
  from: string
  to: string
  amount: number
  currency: string
  purpose_transfer: string
  uetr_reference_id: string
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
  request_user?:any
  approval_user?:any
  document?:any
}


export type updateAccountPOBOTYPE = {
  updatingData: {
    user_id?: string
    pspName: string
    cross_border_bank: string
    vir_acc_num: string
    pro_name: string
    _id?:string
  }
  pagenation: {
    page: number
    pageSize: number
  }
}

export type deleteAccountPOBOTYPE = {
  _id:string
  pagenation: {
    page: number
    pageSize: number
  }
}
