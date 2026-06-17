export type getBpayInfoParams = {
  pagenation: {
    page: number
    pageSize: number
  }
  query: {
    user_id: string
    pspName: string
    cross_border_bank?: any
    vir_acc_num?: any
    pro_name: string
    createdAt: {
      start: Date | null
      end: Date | null
    }
  }
}
