export type deleteOrgUserParams = {
  _id: string
  pagination?: {
    page: number
    pageSize: number
  }
}

export type OrgUserType = {
  _id?: string
  firstName: string
  lastName: string
  email: string
  phonenumber: string
  group: any
  createdBy?: any
}

export type createOrgUserParams = {
  params: {
    firstName: string
    lastName: string
    email: string
    phonenumber: string
    group: string
  }
  pagination?: {
    page: number
    pageSize: number
  }
}

export type editOrgUserParams = {
  params: {
    firstName: string
    lastName: string
    email: string
    phonenumber: string
    group: string
    _id?: string
  }
  pagination?: {
    page: number
    pageSize: number
  }
}
