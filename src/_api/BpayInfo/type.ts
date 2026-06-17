export type getBpayInfoParams = {
  pagenation: {
    page: number
    pageSize: number
  },
  query: {
    email: string
    amountCurType: string
    payMethod: string
    payStatus: string
  }
}