export const apidomain = process.env.NEXT_PUBLIC_BASE_URL
export const expiredtime = process.env.NEXT_PUBLIC_JWT_EXPIRATION

export const BaseURI = `${apidomain}/api/v1/`
export const VaultsURI = `${apidomain}/api/trx/`

export enum ReqMethodsProps {
  get = 'get',
  post = 'post',
  put = 'put',
  delete = 'delete'
}

export const pageSizeOptions = [10, 25, 50, 100]

export const statusOptions = ['allow', 'pending', 'block', 'ipblock', 'ipsuspense']
export const trxStatusOptions = ['completed', 'pending', 'rejected']
export const paymentStatusOptions = ['success', 'pending', 'failure']


export const WalletType = {
  DEPOSIT: 'DEPOSIT',
  WITHDRAW: 'WITHDRAW'
}

export const KYCSTATUSType: any = {
  approved: 'Approved',
  pending: 'In Progress',
  resubmit: 'Resubmit',
  reset: 'Reset',
  postpone: 'Postpone Evaluation',
  notsubmitted: 'Not Submitted'
}

export const Sumsub_KYC = ['nationalIdentityCard', 'passport', 'residencePermit', 'drivingLicense']

export const KYCSTATUSType_default: any = {
  notsubmitted: 'Not Submitted',
  postpone: 'Postpone Evaluation'
}

export const CheckoutType = {
  created: 'CREATED',
  pending: 'PENDING',
  expired: 'EXPIRED',
  completed: 'COMPLETED',
  canceled: 'CANCELLED'
}

export const CORPORATE = ['Vaults_Business_Employee', 'Vaults_Business_SoleClient']

export const VAULTS = ['Vaults_Employee', 'Vaults_Business', 'Vaults_SoleClient']

export const RERA = [
  'Vaults_Rera',
  'Vaults_Rera_Employee',
  'Vaults_Rera_SoleClient',
  'Vaults_Rera_BusinessClient',
  'Vaults_Rera_BusinessClient_Employee',
  'Vaults_Rera_BusinessClient_SoleClient'
]

export const GroupType = ['VAULTS', 'CORPORATE', 'RERA']

export const ObjectGroupType: any = {
  VAULTS: VAULTS,
  CORPORATE: CORPORATE,
  RERA: RERA
}

export const CustomerType = [...CORPORATE, ...VAULTS, ...RERA]

export const productbtndownload = 'productbtn'
export const client_iban_export = 'client_iban_export'
export const vaults_va_export = 'vaults_va_export'
export const vaults_va_addaccount = 'vaults_va_addaccount'
export const customer_vaults_va_addaccount = 'customer_vaults_va_addaccount'
export const own_vaults_va_addaccount = 'own_vaults_va_addaccount'
export const accountstatement = 'accountstatement'
export const accountstatement_editaction = 'accountstatement_editaction'
export const accountstatementLedger = 'accountstatementLedger'
export const accountstatementLedger_dashboard = 'accountstatementLedger_dashboard'
export const clientaccountstatement_export = 'clientaccountstatement_export'
export const organizationprice = 'organizationprice'
export const CustomersAddBTN = 'CustomersAddBTN'
export const BpayInfo = 'BpayInfo'
export const IBAN_ass = 'IBAN_ass'
export const Billing_Action = 'Billing_Action'
export const mss_aggrement = 'mss_aggrement'
export const remittance = 'remittance'
export const payService = 'payService'
export const payouttrx = 'payouttrx'
export const apiAnalysis = 'apiAnalysis'
export const kyc = 'kyc'
export const UIRole = 'UIRole'
export const whitelist = 'whitelist'
export const cross_border_bank_export = 'cross_border_bank_export'
export const cross_border_bank_addaccount = 'cross_border_bank_addaccount'
export const customer_detail_export = 'customer_detail_export'
export const admin_manage_export = 'admin_manage_export'
export const accountstatementpobo_export = 'accountstatementpobo_export'
export const accountstatementpobo_addaccount = 'accountstatementpobo_addaccount'
export const org_profiles_export = 'org_profiles_export'
export const org_profiles_addaccount = 'org_profiles_addaccount'

export const adminLOGO = 'logo'

export const cheque = [
  { value: 'cards', label: 'Cards' },
  { value: 'wallets', label: 'Wallets' },
  { value: 'bankTransfers', label: 'Bank Transfers' },
  { value: 'cash', label: 'Cash' },
  { value: 'cheque', label: 'Cheque' }
]
export const Voided = [
  { value: 'pending', label: 'Pending' },
  { value: 'processed', label: 'Processed' },
  { value: 'failed', label: 'Failed' },
  { value: 'canceled', label: 'Canceled' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'chargeback', label: 'Chargeback' },
  { value: 'onHold', label: 'OnHold' },
  { value: 'uthorized', label: 'Authorized' },
  { value: 'settled', label: 'Settled' },
  { value: 'voided', label: 'Voided' }
]
export const smerchant = ['593118 | Lulum@INRPay .io', '283591 | super@INRPay .io', '019480 | temp@INRPay .io']
export const transferTypes = ['IMPS', 'NEFT']
export const TRXstatus = ['PROCESSING', 'FAILED', 'SUCCESS']

export const POBOSTATUS = ['Pending', 'Approval', 'Rejected']

export const FlaggedStatus = ['Regulatory Compliance', 'KYC/AML Verification', 'Failed/Reverted Transaction', 'Pending Confirmation', 'Insufficient Funds', 'Security or Fraud Check', 'Legal Hold', 'Resolved - Funds Approved']

///Account Balance Reconciliation Status
export const AccountBalanceReconciliationStatusList = [
  'Scheduled',
  'Pending Review',
  'Discrepancy Found',
  'Discrepancy Resolved',
  'Review In Progress',
  'Completed and Balance Approved'
]

export const integrationTypes = ['STAGING', 'LIVE']
export const superPermissionId = '650de5ed31377e309497296d'
export const adminPermissionId = '66eea3d2abfd2e0653d85b0d'
export const customerPermisionId = '650de5ed31377e309497296e'
export const organizationAdminUserPermisionId = '6746f8217ba5940db6b72ff5'
export const organizationUserPermisionId = '6746f881d44dd456af50eb16'
export const organizationCustomerPermisionId = '6746f88ad44dd456af50eb24'
export const VATYPELIST = ['own', 'customers', 'external'];
export const generateTypeLIST = ['Auto', 'Manual'];

export const isSuperAdmin = (id?: string): boolean => {
  const superadmins = [superPermissionId, adminPermissionId]
  if (superadmins.indexOf(String(id)) == -1) {
    return false
  } else {
    return true
  }
}

export const isOrgnisationAdmin = (id?: string): boolean => {
  const orgadmins = [organizationAdminUserPermisionId]
  if (orgadmins.indexOf(String(id)) == -1) {
    return false
  } else {
    return true
  }
}

export const isOrgnisationCustomer = (id?: string): boolean => {
  const orgadmins = [organizationCustomerPermisionId]
  if (orgadmins.indexOf(String(id)) == -1) {
    return false
  } else {
    return true
  }
}

export const isOrgnisation = (id?: string): boolean => {
  const orgadmins = [organizationAdminUserPermisionId, organizationUserPermisionId, organizationCustomerPermisionId]
  if (orgadmins.indexOf(String(id)) == -1) {
    return false
  } else {
    return true
  }
}


const specialRouters = ["/profile/changepassword", "/profile/edit", "/2fa", "/profile/idverification",]

export const isAllowed = (id?: string): boolean => {
  if (specialRouters.indexOf(String(id)) == -1) {
    return false
  } else {
    return true
  }
}

export const getColor = (id?: string): string => {
  let color = ''
  switch (id) {
    case organizationAdminUserPermisionId:
      color = 'blue'
      break;
    case organizationUserPermisionId:
      color = 'blue'
      break;
    case organizationCustomerPermisionId:
      color = 'blue'
      break;
  }
  return color
}

export const getSelectValue = (id: string): string => {
  if (id === 'all') {
    return ''
  } else {
    return id
  }
}

export const generatePassword = () => {
  let chars = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&*()ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let passwordLength = 12;
  let password = "";
  for (let i = 0; i <= passwordLength; i++) {
    let randomNumber = Math.floor(Math.random() * chars.length);
    password += chars.substring(randomNumber, randomNumber + 1);
  }
  return password
}

export const getBillingType = (type?: string, vatype?: string) => {
  let value = 'no_charges'
  if (type == "REMITTANCE ITT" || type == 'CHARGES ITT' || type == 'ITT CHARGES') {
    switch (vatype) {
      case VATYPELIST[0]:
        value = 'own_inward_float'
        break;
      case VATYPELIST[1]:
        value = 'Customer_inward_float'
        break;
      case VATYPELIST[2]:
        value = 'External_inward_float'
        break;
      default:
        value = 'Payee_inward_float'
        break;
    }
  } else if (type == 'REMITTANCE OTT' || type == 'OTT CHARGES' || type == 'CHARGES OTT') {
    switch (vatype) {
      case VATYPELIST[0]:
        value = 'own_outward_float'
        break;
      case VATYPELIST[1]:
        value = 'Customer_outward_float'
        break;
      case VATYPELIST[2]:
        value = 'External_outward_float'
        break;
      default:
        value = 'Payee_outward_float'
        break;
    }
  } else if (type == 'RET OTT' || type == 'REVERSE CHARGES' || type == 'REVERSE OTT CHGS') {
    value = "no_charges"
  }
  return value
}
export const getBillingType1 = (type?: string, vatype?: string) => {
  let value = ''
  if (type == "Manual") {
    switch (vatype) {
      case VATYPELIST[0]:
        value = 'own_manual_float,own_manual_fixed'
        break;
      case VATYPELIST[1]:
        value = 'Customer_manual_float,Customer_manual_fixed'
        break;
      default:
        value = 'Payee_inward_float,Payee_inward_fixed'
        break;
    }
  }
  else if (type == "REMITTANCE ITT" || type == 'CHARGES ITT' || type == 'ITT CHARGES') {
    switch (vatype) {
      case VATYPELIST[0]:
        value = 'own_inward_float,own_inward_fixed'
        break;
      case VATYPELIST[1]:
        value = 'Customer_inward_float,Customer_inward_fixed'
        break;
      case VATYPELIST[2]:
        value = 'External_inward_float,External_inward_fixed'
        break;
      default:
        value = 'Payee_inward_float,Payee_inward_fixed'
        break;
    }
  } else if (type == 'REMITTANCE OTT' || type == 'OTT CHARGES' || type == 'CHARGES OTT' || type == 'RET OTT' || type == 'REVERSE CHARGES' || type == 'REVERSE OTT CHGS') {
    switch (vatype) {
      case VATYPELIST[0]:
        value = 'own_outward_float,own_outward_fixed'
        break;
      case VATYPELIST[1]:
        value = 'Customer_outward_float,Customer_outward_fixed'
        break;
      case VATYPELIST[2]:
        value = 'External_outward_float,External_outward_fixed'
        break;
      default:
        value = 'Payee_outward_float,Payee_outward_fixed'
        break;
    }
    // } else if (type == 'RET OTT' || type == 'REVERSE CHARGES' || type == 'REVERSE OTT CHGS') {
    //   value = "no_charges"
  }
  return value
}

export const OTT_CHARGES = "6756723f15bc5e895500387b"
export const REMITTANCE_OTT = "6756724815bc5e895500388f"

export const REMITTANCE_ITT = "6756724415bc5e8955003885"
export const CHARGES_ITT = "6756723515bc5e8955003867"
export const ITT_CHARGES = "6756723a15bc5e8955003871"
export const REVERSE_CHARGES = "6756725315bc5e89550038a3"
export const REVERSE_OTT_CHGS = "67657b8248f854e9db6e82df"
export const RET_OTT = "6756725015bc5e8955003899"

export const EASYLINK_STATE: any = {
  1: 'create',
  2: 'confirm',
  3: 'held',
  4: 'review',
  5: 'payout',
  6: 'sent',
  7: 'complete',
  8: 'canceled',
  9: 'failed',
  10: 'refund success',
  26: 'processing bank partner',
  27: 'remind recipient',
}


export const VAULTS_API_TYPE : any = {
  'easylink' : 'Global B2B Payout',
  // 'digit9' : 'AED-USD Payout',
}