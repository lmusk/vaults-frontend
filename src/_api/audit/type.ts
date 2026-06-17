export type AuditRowType = {
  id: string
  eventType: string
  description: string
  userId: any
  loginIP: string
  changedFrom: string
  changedTo: string
  platform: string
  device: string
  createdAt: Date
}

export type getAuditParams = {
  pagination: {
    page: number
    pageSize: number
  }
  query: {
    eventType: string
    description: string
    userID: string
    loginIP: string
    createdAtFrom: Date
    createdAtTo: Date
  }
}
