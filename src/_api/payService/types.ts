import { payServiceRowType } from "src/types/apps/payServiceTypes"

export type getPay = {
  pagenation: {
    page: number
    pageSize: number
  },
  query: payServiceRowType
}