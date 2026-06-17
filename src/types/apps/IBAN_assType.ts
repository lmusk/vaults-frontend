export type IBAN_vir_assType = {
  user_id?: string
  email?: string
  pspName: string
  cross_border_bank: string
  vir_acc_num: string
  pro_name: string
  createdAt?: Date
  updatedAt?: Date
}

export type Column_IBAN_vir_assType = {
  user_id: any
  email?: string
  pspName: any
  cross_border_bank: any
  vir_acc_num: any
  pro_name: string
  createdAt?: Date
  updatedAt?: Date
  id?: string
}


export type updateIBAN_vir_assType = {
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

export type deleteIBAN_vir_assType = {
  _id:string
  pagenation: {
    page: number
    pageSize: number
  }
}
