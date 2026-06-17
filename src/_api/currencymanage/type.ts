export type CurrencyRowType = {
    currency: string
    // icon:  string
    id?:string
}

export type getCurrencyParams = {
    pagenation: {
        page: number
        pageSize: number
    }
}

export type createCurrencyParams = {
    data: CurrencyRowType,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type orderchangeCurrencyParams = {
    data: CurrencyRowType,
    flag: boolean,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type deleteCurrencyParams = {
    _id?: string,
    pagenation: {
        page: number
        pageSize: number
    }
}

export type editCurrencyParams = {
    data: CurrencyRowType,
    pagenation: {
        page: number
        pageSize: number
    }
}
