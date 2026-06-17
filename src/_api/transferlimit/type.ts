export type createTransferLimitParams = {
    pspName: string
    minLimit: number
    maxLimit: number
}

export type editTransferLimitParams = {
    pspName: string
    minLimit: number
    maxLimit: number
    _id?: string
}
