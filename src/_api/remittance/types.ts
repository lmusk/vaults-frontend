import { Dayjs } from 'dayjs'
import { DateType } from "src/types/forms/reactDatepickerTypes"

export type getRemi = {
  pagenation: {
    page: number
    pageSize: number
  },
  query: {
    createdAtFrom?: DateType,
    createdAtTo?: DateType
  }
}