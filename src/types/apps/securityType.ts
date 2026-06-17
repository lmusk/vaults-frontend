export type whitelistRowType = {
    ipaddress:any,
    id: number,
    username: string   
    pspName: string[]   
    userId: string   
    deletedAt?:string
    deletedip?: string[]
}

export type BlacklistRowType = {
    bankaccount:any,
    id: number,
    username: string   
    pspName: string[]   
    userId: string   
    createdAt:string
}