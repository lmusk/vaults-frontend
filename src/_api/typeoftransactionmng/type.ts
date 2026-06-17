export type TypeofTrxRowType = {
    typeoftransaction: string
    // icon:  string
    id?:string
}

export type getTypeofTrxParams = {
    pagenation: {
        page: number
        pageSize: number
    }
}

export type createTypeofTrxParams = {
    data: TypeofTrxRowType,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type orderchangeTypeofTrxParams = {
    data: TypeofTrxRowType,
    flag: boolean,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type deleteTypeofTrxParams = {
    _id?: string,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type editTypeofTrxParams = {
    data: TypeofTrxRowType,
    pagenation: {
        page: number
        pageSize: number
    }
}
