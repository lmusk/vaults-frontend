export type transitionQueryType = {
  pspName: string
  transactionId: string
  previousCheckedDate: {
    start: Date
    end: Date
  }
  previousStatus: string
  currentStatus: string
  createdAt: {
    start: Date
    end: Date
  }
}

export type getBpayInfoParams = {
  pagenation: {
    page: number
    pageSize: number
  }
  query: transitionQueryType
}
