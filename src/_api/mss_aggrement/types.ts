export type getDoc = {
  pagenation: {
    page: number
    pageSize: number
  },
  query: {
    email: string
  },
}

export type changeDoc = {
  email: string,
  status: boolean
  pagenation: {
    page: number
    pageSize: number
  },
  query: {
    email: string
  },
}