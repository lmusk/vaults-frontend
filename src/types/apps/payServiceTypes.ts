export type payServiceRowType = {
    status? : string
    sendercurrencyType: string
    receivercurrencyType: string
    senderCountryCode: string
    receiverCountryCode: string
    transferType: string
    name: string
    integrationType: string
    accountID: string
    APIKey: string
    SecretKey: string
    MerchantID: string
    DigitUsername: string
    DigitPassword: string
    DigitGrantType: string
    Webhook: string
    Tokens: string
    IPWhitelisting: string
    APIRequestURL: string
    APIStatusURL: string
    APIGetBalanceURL: string
    APIRefundURL: string
    ReturnURL: string
    createdAt?: Date 
    _id?: string
    createdAtFrom?: Date | null
    createdAtTo?: Date | null
}