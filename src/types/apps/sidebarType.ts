export type createSidebarParams = {
  title: string
  icon: string
  navLink: string
  status: boolean
  pid?: string
  roles?: any
}

export type updateSidebarParams = {
  item: {
    title: string
    icon: string
    navLink: string
    status: boolean
    pid?: string
    roles?: any
  }
  _id?: string
}

export type deleteSidebarParams = {
  _id?: string
}
export type orderupdateSidebarParams = {
  action: string
  _id?: string
}
