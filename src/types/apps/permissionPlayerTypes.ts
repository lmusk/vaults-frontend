export type PermissionPlayerRowType = {
  title: string
  id: string
  _id: string
}

export type createPermissionPlayerParams = {
  title: string
  pagenation: {
    page: number
    pageSize: number
  }
}

export type getPermissionPlayerParams = {
  pagenation: {
    page: number
    pageSize: number
  }
}

export type updatePermissionPlayerParams = {
  title: string
  pagenation: {
    page: number
    pageSize: number
  }
  _id: string
}

export type deletePermissionPlayerParams = {
  _id: string
  pagenation: {
    page: number
    pageSize: number
  }
}

export type orderupdatePermissionPlayerParams = {
  _id: string
  action: string
  pagenation: {
    page: number
    pageSize: number
  }
}
