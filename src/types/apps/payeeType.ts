export type PayeeRowType = {
  // For Company Details of SENDER
  sender_company_name: string,
  sender_registration_num: string,
  sender_phone_num: string,
  sender_country_of_incorporation: string,
  sender_address1: string,
  sender_address2: string,
  sender_com_state: string,
  sender_com_city: string,
  sender_post_code: string,
  relationship_with_receiver: string,
  sender_kyt_document: string,
  sender_filename: string,
  // For Company Details of RECEIVER
  receiver_type: string,
  receiver_company_name: string,
  receiver_registration_num: string,
  receiver_phone_num: string,
  receiver_country_of_incorporation: string,
  receiver_address1: string,
  receiver_address2: string,
  receiver_com_state: string,
  receiver_com_city: string,
  receiver_post_code: string,
  receiver_kyt_document: string,
  receiver_filename: string,
  // For Bank Details
  bank_name: string,
  bank_account_num: string,
  receiver_bank_name: string,
  bank_country: string,
  currency?: any,
  bic_swift: string,
  intermediary_bank_swift_code: string,
  bank_ABA: string,
  intermediary_bank_name: string,
  id: number,
  _id: string,
  status: string,
  isChecked: boolean,
  beneficiary_kyt_document: string,
  bank_filename: string
}

export type createPayeeParams = {
  payee: {
    // For Company Details of SENDER
    sender_company_name: string,
    sender_registration_num: string,
    sender_phone_num: string,
    sender_country_of_incorporation: string,
    sender_address1: string,
    sender_address2: string,
    sender_com_state: string,
    sender_com_city: string,
    sender_post_code: string,
    relationship_with_receiver: string,
    // For Company Details of RECEIVER
    receiver_type: string,
    receiver_company_name: string,
    receiver_registration_num: string,
    receiver_phone_num: string,
    receiver_country_of_incorporation: string,
    receiver_address1: string,
    receiver_address2: string,
    receiver_com_state: string,
    receiver_com_city: string,
    receiver_post_code: string,
    receiver_kyt_document: string,
    // For Bank Details
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string,
    intermediary_bank_swift_code: string,
    bank_ABA: string,
    intermediary_bank_name: string,
    beneficiary_kyt_document: string
  }
  pagenation: {
    page: number
    pageSize: number
  },
  query: {}
}

export type updatePayeesParams = {
  payee: {
    _id: string,
    // For Company Details of SENDER
    sender_company_name: string,
    sender_registration_num: string,
    sender_phone_num: string,
    sender_country_of_incorporation: string,
    sender_address1: string,
    sender_address2: string,
    sender_com_state: string,
    sender_com_city: string,
    sender_post_code: string,
    relationship_with_receiver: string,
    // For Company Details of RECEIVER
    receiver_type: string,
    receiver_company_name: string,
    receiver_registration_num: string,
    receiver_phone_num: string,
    receiver_country_of_incorporation: string,
    receiver_address1: string,
    receiver_address2: string,
    receiver_com_state: string,
    receiver_com_city: string,
    receiver_post_code: string,
    receiver_kyt_document: string,
    // For Bank Details
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string,
    intermediary_bank_swift_code: string,
    bank_ABA: string,
    intermediary_bank_name: string,
    beneficiary_kyt_document: string,
  }
  pagenation: {
    page: number
    pageSize: number
  },
  query?: {
    sender_company_name: string,
    receiver_company_name: string,
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string
  }
}

export type getPayeesParams = {
  pagenation: {
    page: number
    pageSize: number
  }
  query?: {
    sender_company_name: string,
    receiver_company_name: string,
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string
  }
}

export type EnablePayeeParams = {
  _id: string
  query: {}
  pagenation: {
    page: number
    pageSize: number
  }
  isChecked: boolean
}

export type DeletePayeeParams = {
  _id: string
  pagenation: {
    page: number
    pageSize: number
  },
  query?: {
    sender_company_name: string,
    receiver_company_name: string,
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string
  }
}

export type exportParams = {
  type: string,
  query?: {
    sender_company_name: string,
    receiver_company_name: string,
    bank_name: string,
    bank_account_num: string,
    receiver_bank_name: string,
    bank_country: string,
    currency: string,
    bic_swift: string
  }
}