export type ServerRowType = {
  serverID: number
  userID: {
    _id: string
    username: string
    email: string
  }
  serverName: string
  projectID: {
    _id: string
    name: string
    userID: string
  }
  public_ip_address: string
  private_ip_address: string
  vcpus: number
  memory: string
  disk: string
  location: {
    id: number
    location: string
    icon: string
  }
  created_at: string
  status: string
  _id: string
}


export type getServersParams = {
  pagenation: {
    page: number
    pageSize: number
  }
}