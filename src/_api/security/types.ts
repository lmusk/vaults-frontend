export type getWhitelist = {
  pagenation: {
    page: number
    pageSize: number
  }
  query: {
    username: string
    ipaddress?: string
    deletedip?: string
    pspName?: string
    // deletedAtFrom: Date
    // deletedAtTo: Date
  }
}

export type updateWhitelist = {
  data: {
    userId: string
    ipaddress: any[],
    deletedIPlist: any[]
    pspName: any[]
  }
}

export type getBlacklist = {
  pagenation: {
    page: number
    pageSize: number
  }
  query: {
    pspName?: string
    userId: string
  }
}

export type updateBlacklist = {
  data: {
    userId: string
    bankaccount: any[]
    pspName: any[]
  }
}
