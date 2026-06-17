export type Column_OrgBillingTYPE = {
  name: string;
  created_userid?: any
  bank_charges: boolean;

  own_inward_float: number;
  own_inward_fixed: number;
  own_outward_float: number;
  own_outward_fixed: number;
  Customer_inward_float: number;
  Customer_inward_fixed: number;
  Customer_outward_float: number;
  Customer_outward_fixed: number;

  Customer_manual_float: number;
  Customer_manual_fixed: number;
  own_manual_float: number;
  own_manual_fixed: number;

  External_inward_float: number;
  External_inward_fixed: number;
  External_outward_float: number;
  External_outward_fixed: number;
  Payee_inward_float: number;
  Payee_inward_fixed: number;
  Payee_outward_float: number;
  Payee_outward_fixed: number;

  own_stablecoin_inward_float: number;
  own_stablecoin_inward_fixed: number;
  own_stablecoin_swap_float: number;
  own_stablecoin_swap_fixed: number;
  own_stablecoin_outward_float: number;
  own_stablecoin_outward_fixed: number;
  customer_stablecoin_inward_float: number;
  customer_stablecoin_inward_fixed: number;
  customer_stablecoin_swap_float: number;
  customer_stablecoin_swap_fixed: number;
  customer_stablecoin_outward_float: number;
  customer_stablecoin_outward_fixed: number;

  account_opening_cost: number
  account_modification: number
  account_mmg: number
  min_deposit: number;
  min_account_balance: number;
  currency: any
  usdt_deposit: number
  usdt_withdraw: number
  createdAt?: Date
  updatedAt?: Date
  id?: string
  _id?: string
}

export type getOrgBillingParams = {
  pagination: {
    page: number
    pageSize: number
  },
  query: {}
}

export type createOrgBillingParams = {
  params: Column_OrgBillingTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type updateOrgBillingParams = {
  params: Column_OrgBillingTYPE
  pagination: {
    page: number
    pageSize: number
  }
}

export type deleteOrgBillingParams = {
  _id?: string
  pagination: {
    page: number
    pageSize: number
  }
}
