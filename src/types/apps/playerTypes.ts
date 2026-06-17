export type PlayerRowType = {
  username: string
  email: string
  password?: string
  firstname: string
  lastname: string
  mobilenumber: string
  balance: string
  status: string
  joinDevice: string
  permissionplayerid?: any
  currencyid?: any
  id: number
  _id: string
}

export type createPlayerParams = {
  user: {
    username: string
    email: string
    password?: string
    firstname: string
    lastname: string
    mobilenumber: string
    status: string
    permissionplayerid: string
    currencyid: string
  }
  pagenation: {
    page: number
    pageSize: number
  }
}

export type getPlayersParams = {
  pagenation: {
    page: number
    pageSize: number
  }
}

export type updatePlayerParams = {
  user: {
    username: string
    email: string
    password?: string
    firstname: string
    lastname: string
    mobilenumber: string
    status: string
    permissionplayerid: string
    currencyid: string
    _id: string
  }
  pagenation: {
    page: number
    pageSize: number
  }
}

export type deletePlayerParams = {
  _id: string
  pagenation: {
    page: number
    pageSize: number
  }
}

export type resetPlayerPassParams = {
  _id: string
  password: string
}

export type CreditchangePlayerProps = {
  _id: string
  credit: number,
  pagenation: {
    page: number
    pageSize: number
  }

}

export type KycUpdateStatusProps = {
  id?: string
  status: string,
  field: string,
  userEmail: string,
  pagenation?: {
    page: number
    pageSize: number
  }

}

export type KycCompleteUpdateStatusProps = {
  id: string
  status: number,
}
