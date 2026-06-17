import { queryType } from "src/types/apps/payouttrxTypes"

export type getPay = {
  pagenation: {
    page: number
    pageSize: number
  },
  query?: any
}