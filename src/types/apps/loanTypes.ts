import { PlayerRowType } from './playerTypes'

export type Loan = {
  id: string
  _id: string
  purpose: string
  userId: Partial<PlayerRowType>
  amount: number
  interest: number
  months: number
  status: string
  nextAt: Date
  startedAt: Date
}

export type GetLoansParams = {
  page: number
  pageSize: number
}
