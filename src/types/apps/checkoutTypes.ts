import { DateType } from 'src/types/forms/reactDatepickerTypes'

export type searchCheckoutParams = {
  params: {
    username?: string
    amount?: number
    currency?: string
    status?: string
    createdAt?: string
  }
  pagination: {
    page: number
    pageSize: number
  }
}

export type loadAllcheckoutParams = {
  startDate: DateType
  endDate: DateType
}
export type refreshParams = {
  params: {
    transaction_id: string
  }
  pagination: {
    page: number
    pageSize: number
  }
}