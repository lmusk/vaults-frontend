export type FeesetupPricingType = {
  servicename: string
  methodname: string
  note?: string
  fee?: any
  mappingId?: string
  countryId: any
  id: string
}

export type updateFeepricingParams = {
  servicename: string
  methodname: string
  note?: string | undefined
  countryId: string
  _id: string
}

export type createFeepricingParams = {
  servicename: string
  methodname: string
  note?: string
  countryId: string
}

export type getFeemappingParams = {
  playerId: string
  countryId: string
}

export type createFeemappingParams = {
  playerId: string
  countryId: string
  pricingId: string
  fixedFee: number
  percentFee: number
}

export type updateFeemappingParams = {
  id: string
  countryId: string
  playerId: string
  fixedFee: number
  percentFee: number
}

export type deleteFeemappingParams = {
  id: string
  countryId: string
  playerId: string
}

export type createCommonFeeParams = {
  item: string
  validfrom: string
  amount: number
}

export type updateCommonFeeParams = {
  _id: string
  item: string
  validfrom: string
  amount: number
}

export type createLocalFeeParams = {
  item: string
  currency: string
  price: number
}

export type updateLocalFeeParams = {
  _id: string
  item: string
  currency: string
  price: number
}
