export type PermissionRowType = {
  parentId: string
  title: string
  id: string
  order: number
  description: string
  _id: string
}

export type createPermissionParams = {
  title: string
  description: string
  parentId: string
  pagenation: {
    page: number
    pageSize: number
  }
}

export type getPermissionParams = {
  pagenation: {
    page: number
    pageSize: number
  }
}

export type updatePermissionParams = {
  title: string
  description: string
  parentId: string
  pagenation: {
    page: number
    pageSize: number
  }
  _id: string
}

export type deletePermissionParams = {
  _id: string
  pagenation: {
    page: number
    pageSize: number
  }
}

export type orderupdatePermissionParams = {
  _id: string
  action: string
  pagenation: {
    page: number
    pageSize: number
  }
}
