export type payouttrxRowType = {
  currency: string
  pspName?: string
  pspTransferType?: string
  integrationType?: string
  merchantClientID?: string
  // remittanceDateTime: string
  amountTransferred?: string
  transferType?: string
  // transactionID: string
  // bankRefNumber: string
  bankAccountHolderName?: string
  bankAccountNumber?: string
  bankIFSCCode?: string
  bankBankName?: string
  bankBranchName?: string
  emailAddress?: string
  mobileNumber?: string
  payeeName?: string
  toUpi?: string
  // status: string
  // error: string
  // request_ip: string
  // createdAt?: string
  _id?: string
  remittance_code: string
}
export type payouttrxRowType_ICE = {
  currency: string
  pspName?: string
  pspTransferType?: string
  merchantClientID?: string
  // remittanceDateTime: string
  amountTransferred?: string
  transferType?: string
  // transactionID: string
  // bankRefNumber: string
  bankAccountHolderName?: string
  bankAccountNumber?: string
  bankIFSCCode?: string
  bankBankName?: string
  bankBranchName?: string
  emailAddress?: string
  mobileNumber?: string
  payeeName?: string
  toUpi?: string
  // status: string
  // error: string
  // request_ip: string
  // createdAt?: string
  _id?: string
}

export type payouttrxRowType_RemitPro_Sender = {
  pspName: string
  idType: string
  idNumber: string
  firstName: string
  lastName: string
  gender: string
  dateOfBirth: string
  placeOfBirth: string
  countryId: string
  provinceId: string
  cityId: string
  suburbId: string
  areaId: string
  postCode: string
  address: string
  domicileCountryId: string
  domicileProvinceId: string
  domicileCityId: string
  domicilePostCode: string
  domicileAddress: string
  phone: string
  nationality: string
  email: string
  idPublicationDate: string
  validUntilDate: string
  _id?: string
  integrationType?: string
}

export type payouttrxRowType_RemitPro_Recipient = {
  pspName: String
  firstName: string
  lastName: string
  countryId: string
  provinceId: string
  cityId: string
  suburbId: string
  areaId: string
  _id?: string
  integrationType?: string
}

export type payouttrxRowType_RemitPro = {
  pspName: string
  referenceId: string
  bankCode: string
  bankAccountNumber: string
  remarks: string
  amount: number
  remittanceSenderId: string
  remittanceRecipientId: string
  sourceOfFundId: string
  purposeOfFundId: string
  _id?: string
  integrationType?: string
}

export type queryType = {
  currency: string
  pspName: string
  pspTransferType: string
  merchantClientID: string
  checkedAt: {
    start: Date
    end: Date
  }
  type: string
  filename: string
  remittanceDateTime: {
    start: Date
    end: Date
  }
  amountTransferred: string
  transferType: string
  transactionID: string
  bankRefNumber: string
  bankAccountHolderName: string
  bankAccountNumber: string
  bankIFSCCode: string
  bankBankName: string
  bankBranchName: string
  status: string
  error: string
  request_ip: string
  createdAt: {
    start: Date
    end: Date
  }
}

export type payouttrxDigitRowType = {
  pspName: string
  sending_amount: string
  source_of_income: string
  purpose_of_txn: string
  service_type: string
  senderCustomer: string
  sender_IdType: string
  sender_IdCode: string
  receiver_name: string
  receiver_nationality: string
  receiver_IdType: string
  receiver_IdCode: string
  receiver_town: string
  bankIsoCode: string
  ibanCode: string
  _id?: string
  integrationType?: string
  remittance_code: string
}

export type payouttrxConnecxRowType = {
  pspName: string
  sending_amount: string
  paymentRef: string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  bankCode: string
  recipientAccountNumber: string
  _id?: string
}

export type payouttrx_easylink_rowType = {
  // pspName: any
  vaultsVA: any
  vaultsVA_id?: string
  destination_amount: string
  payee: string
  email: string
  relation: string
  relation_code?: string
  purpose: string
  purpose_code?: string
  source_of_income: string
  source_of_income_code?: string
  _id?: string
}

export type payouttrxRowType_ICE_ = {
  filename?: string
  currency: any
  pspName?: string
  balance?: string
  pspTransferType?: string
  merchantClientID?: string
  remittanceDateTime?: string
  amountTransferred?: string
  transferType?: string
  transactionID?: string
  bankRefNumber?: string
  bankAccountHolderName?: string
  bankAccountNumber?: string
  bankIFSCCode?: string
  bankBankName?: string
  bankBranchName?: string
  status: string
  error: string
  request_ip: string
  createdAt?: string
  _id?: string
  type: string
  merchantRefNumber?: string
  checkedAt?: string
  emailAddress?: string
  mobileNumber?: string
  payeeName?: string
  toUpi?: string
  callbackTxnId?: string
}

export type payouttrxRowType_ = {
  currencyM?: any
  filename?: string
  currency: any
  pspName?: string
  balance?: string
  pspTransferType?: string
  merchantClientID?: string
  remittanceDateTime?: string
  amountTransferred?: string
  transferType?: string
  transactionID?: string
  bankRefNumber?: string
  bankAccountHolderName?: string
  bankAccountNumber?: string
  bankIFSCCode?: string
  bankBankName?: string
  bankBranchName?: string
  status: string
  error: string
  request_ip: string
  createdAt?: string
  _id?: string
  type: string
  merchantRefNumber?: string
  checkedAt?: string
  emailAddress?: string
  mobileNumber?: string
  toUpi?: string
  callbackTxnId?: string
}

export type payouttrxDigit9RowType_ = {
  balance?: string
  filename?: string
  pspName: string
  transaction_ref_number: string
  status: string
  substatus: string
  expires_at_gmt: string
  sendingAmount: string
  source_of_income: string
  purpose_of_txn: string
  service_type: string
  senderCustomer: string
  sender_IdType: string
  sender_IdCode: string
  receiver_name: string
  receiver_nationality: string
  receiver_IdType: string
  receiver_IdCode: string
  receiver_town: string
  bank_iso_code: string
  bank_iban: string
  request_ip: string
  createdAt?: string
  updatedAt?: string
  _id?: string
  type: string
}

export type payouttrxRowType_RemitPro_ = {
  trxId: string
  trxTotalAmount: string
  trxRates: string
  trxNumber: string
  code: string
  status: string
  mtcn: string
  pspName: string
  referenceId: string
  bankCode: string
  bankAccountNumber: string
  remarks: string
  amount: string
  remittanceSenderId: string
  remittanceRecipientId: string
  sourceOfFundId: string
  purposeOfFundId: string
  request_ip: string
  createdAt?: string
  updatedAt?: string
  _id?: string
}

export type payouttrxRowType_RemitPro_Sender_ = {
  pspName: string
  idType: string
  idNumber: string
  firstName: string
  lastName: string
  gender: string
  dateOfBirth: string
  placeOfBirth: string
  countryId: string
  provinceId: string
  cityId: string
  suburbId: string
  areaId: string
  postCode: string
  address: string
  domicileCountryId: string
  domicileProvinceId: string
  domicileCityId: string
  domicilePostCode: string
  domicileAddress: string
  phone: string
  nationality: string
  email: string
  idPublicationDate: string
  validUntilDate: string
  senderId?: string
  createdAt?: string
  _id?: string
}

export type payouttrxRowType_RemitPro_Recipient_ = {
  pspName: string
  firstName: string
  lastName: string
  gender: string
  dateOfBirth: string
  placeOfBirth: string
  countryId: string
  provinceId: string
  cityId: string
  suburbId: string
  areaId: string
  postCode: string
  recipientId?: string
  createdAt?: string
  _id?: string
}

export type payouttrxConnecxRowType_ = {
  pspName: string
  integrationType: string
  txnId: string
  status: string
  processedAmount: string
  sending_amount: string
  paymentRef: string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string
  bankCode: string
  recipientAccountNumber: string
  createdAt?: string
  updatedAt?: string
  request_ip: string
  _id?: string
}

export type payouttrx_easylink_rowType_ = {
  pspName: string
  integrationType: string
  reference: string
  state: string
  reason: string
  rate: string
  fee: string
  source: any
  destination: any
  transaction: any
  vaultsVA: any
  createdAt?: string
  updatedAt?: string
  request_ip: string
  _id?: string
}
