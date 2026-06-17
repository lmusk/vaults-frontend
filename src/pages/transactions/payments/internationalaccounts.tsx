// ** React Imports
import { useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box, { BoxProps } from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import AddIcon from '@mui/icons-material/Add';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertLinkIcon from '@mui/icons-material/InsertLink';

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { useAuth, useLoading } from 'src/hooks/useAuth'
import { styled, useTheme } from '@mui/material/styles'
import { Country, State, City } from 'country-state-city'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { Dialog, DialogContent, DialogTitle, List, ListItem, ListItemText, MenuItem, Tooltip } from '@mui/material'
import { create_masterstatement_with_payment, get_currencyList, getAllPayees, getHomeData, getMinAccountBalance, getWalletbalance_byvaaccountid } from 'src/_api'
import { apidomain, isOrgnisationAdmin, isOrgnisationCustomer, isSuperAdmin } from 'src/configs'
import dayjs, { Dayjs } from 'dayjs'
import toast from 'react-hot-toast'
import { useRouter } from 'next/router'
import Link from '@mui/material/Link';
import { check_doc_status } from 'src/_api/mss_aggrement'

const CalcWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  '&:not(:last-of-type)': {
    marginBottom: theme.spacing(0)
  }
}))

const Internationalaccounts = () => {

  const theme = useTheme()

  const { user } = useAuth()
  const { setLoading } = useLoading()
  const router = useRouter()
  const sourceOfFunds = ['Salary/Employment Income', 'Business Income', 'Savings', 'Gift/Inheritance', 'Loan or Credit', 'Investment Returns', 'Government Assistance', 'Pension/Retirement Funds', 'Sale of Property/Assets', 'Foreign Remittance', 'Dividend Payments', 'Rental Income', 'Royalties', 'Insurance Claims', 'Refunds/Returns', 'Crowdfunding/Donations', 'Currency Transactions', 'Sale of Shares/Stocks']
  const [file, setFile] = useState<any>(null)
  const [vaccounts, setVAccounts] = useState<any>([])
  const [beneficiary, setBeneficiary] = useState<any>([])
  const [balance, setBalance] = useState(0);
  const [date, setDate] = useState<Dayjs>(dayjs())
  const [type, setType] = useState<string>('')
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [accountMinBalance, setAccoutMinBalance] = useState<number>(0)
  const [commissionFee, setCommissonFee] = useState<any>({
    Payee_outward_float: null,
    Payee_outward_fixed: null
  })
  const [msaStatus, setMSAStatus] = useState<any>({
    status: true,
    org_admin_email: ''
  })
  const [sendData, setSendData] = useState<any>({
    fromAccount: null,
    tobeneficiary: null,
    remarks: '',
    sourcefund: null,
    amount: 0,
    // additional information
    bank_name: '',
    bank_account_num: '',
    receiver_bank_name: '',
    bank_country: '',
    currency: null,
    bic_swift: '',
  })
  const [errors, setErrors] = useState<any>({
    fromAccount: false,
    tobeneficiary: false,
    remarks: false,
    sourcefund: false,
    amount: false,
    // additional errors
    bank_name: false,
    bank_account_num: false,
    receiver_bank_name: false,
    bank_country: false,
    currency: false,
    bic_swift: false,
  })

  const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
  });

  useEffect(() => {
    getHomeData().then(rdata => {
      if (rdata.status) setVAccounts(rdata.data.accounts)
    })
    getAllPayees().then(cdata => {
      if (cdata.status) setBeneficiary(cdata.data)
    })
    check_doc_status().then(async result => {
      if (result.status) {
        setMSAStatus(result.data)
      }
    });
    get_currencyList().then(cdata => {
      if (cdata.status) {
        setCurrencyList(cdata.data)
      }
    })
  }, [])

  const get_vawalletbalance = async () => {
    if (sendData.fromAccount) {
      const rdata = await getWalletbalance_byvaaccountid({ va_accountid: sendData.fromAccount._id })
      if (rdata.status) {
        setBalance(rdata.data)
      }
    }
  }

  useEffect(() => {
    if (!sendData.fromAccount) {
      setAccoutMinBalance(0)
      setCommissonFee({ ...commissionFee, Payee_outward_float: null, Payee_outward_fixed: null })
      return
    }
    setLoading(true)
    // get_vawalletbalance()
    getMinAccountBalance(sendData.fromAccount?._id).then(result => {
      if (result.status) {
        setAccoutMinBalance(result.data.min_account_balance)
        setCommissonFee({ ...commissionFee, Payee_outward_float: result.data.Payee_outward_float, Payee_outward_fixed: result.data.Payee_outward_fixed })
      }
    })
    setLoading(false)
  }, [sendData.fromAccount])

  const downloadTemplate = async (key: string) => {
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${key}`
    let e: any = window.document.createEvent('MouseEvents')
    e.initMouseEvent('click', true, true)
    a.dispatchEvent(e)
  }

  const onSubmit = async () => {
    if (!sendData.fromAccount || !sendData.tobeneficiary || !sendData.remarks || !sendData.sourcefund || Number(sendData.amount) <= 0) {
      let hasError: any = {}
      Object.keys(sendData).map(key => (!sendData[key]) ? hasError[key] = true : '')
      setErrors({ ...errors, ...hasError })
      return
    }
    if (!file) {
      toast.error('Please select a file to upload')
      return
    }
    const query: any = {
      // runningBalance: Number(balance) + Number(sendData.amount) * -1,
      runningBalance: 0,
      debit: sendData.amount,
      trxDesp2: `${sendData.amount} ${sendData.fromAccount.currency} _${sendData.remarks} ${date.toDate()} _${sendData.fromAccount.accountNumber} - ${sendData.fromAccount.name} TO ${type === 'manual' ? sendData.tobeneficiary : (sendData.tobeneficiary.bank_account_num + ' ' + sendData.tobeneficiary.bank_name)}`,
      date: date ? date.toDate() : null,
      va_accountid: sendData.fromAccount._id,
      remarks: sendData.sourcefund,
      remitting_party_name: type === 'manual' ? sendData.tobeneficiary : sendData.tobeneficiary.bank_name,
      trxDesp1: 'TRANSFER',
      credit: 0,
    }
    const formData = new FormData();
    Object.keys(query).map((key) => {
      formData.append(key, query[key]);
      return key;
    });
    formData.append('files', file)
    setLoading(true)
    const rdata = await create_masterstatement_with_payment(formData)
    if (rdata.data.data === 'success') {
      toast.success(rdata.data.message)
      setSendData({
        ...sendData,
        fromAccount: null,
        tobeneficiary: null,
        remarks: '',
        sourcefund: null,
        amount: 0,
      })
      setErrors({
        ...errors,
        fromAccount: false,
        tobeneficiary: false,
        remarks: false,
        sourcefund: false,
        amount: false,
      })
    } else toast.error(rdata.data.message)
    setLoading(false)
  }

  const changeBankDetails = async (type: string) => {
    setSendData({ ...sendData, tobeneficiary: null })
    setType(type)
  }

  const handleInputVal = (event: any) => {
    !event.target.value ? setErrors({ ...errors, [event.target.name]: true }) : setErrors({ ...errors, [event.target.name]: false })
    setSendData({ ...sendData, [event.target.name]: event.target.value })
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Payments / To International Accounts
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
          {!msaStatus.status && !msaStatus.org_admin_email ? (
            <Grid item xs={12} sx={{ mt: 5 }}>
              <Card sx={{ p: 5, display: 'flex', gap: 2 }}>
                <Typography color='#0082FB' variant='h5' sx={{ fontStyle: 'italic' }}>Reminder: Your Account MSA Document is pending submission or approval.</Typography>
                <Typography color='text.secondary' variant='h5' sx={{ fontStyle: 'italic' }}> Please <Link href="/mss/aggrements/" underline="hover" color='#2fff54'>click here</Link> to upload or check the status.</Typography>
              </Card>
            </Grid>
          ) : !msaStatus.status && msaStatus.org_admin_email ? (
            <Grid item xs={12} sx={{ mt: 5 }}>
              <Card sx={{ p: 5, display: 'flex', gap: 2 }}>
                <Typography color='#0082FB' variant='h5' sx={{ fontStyle: 'italic' }}>Reminder: Payments are not yet activated on your account.</Typography>
                <Typography color='text.secondary' variant='h5' sx={{ fontStyle: 'italic' }}> Please reach out to support <Link href="#" variant="body2" underline="hover" color='#2fff54'>{msaStatus?.org_admin_email}</Link> to enable them.</Typography>
              </Card>
            </Grid>
          ) : null}
        </Grid>
        <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'end' }}>
          <Box sx={{ mb: 3 }} textAlign={'right'}>
            <Tooltip placement='top' title='Downloading Invoice Template'>
              <Button variant='outlined' color='primary' onClick={() => downloadTemplate('Payment_Invoice_Template.pdf')}>
                <Icon icon='tabler:download' /> &nbsp;
                Invoice Template Download
              </Button>
            </Tooltip>
            <Tooltip placement='top' title='Click To Add Payee'>
              <Button variant='contained' color='primary' sx={{ ml: 5 }} onClick={() => { router.replace('/transactions/payees') }}>
                <AddIcon sx={{ mr: 1 }} />
                ADD PAYEE
              </Button>
            </Tooltip>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={12} item>
                <CustomAutocomplete
                  autoHighlight
                  options={vaccounts}
                  value={sendData.fromAccount}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, fromAccount: true }) : setErrors({ ...errors, fromAccount: false })
                    setSendData({ ...sendData, fromAccount: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => `${option.accountNumber}  ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Please Select'
                      label="FROM ACCOUNT NUMBER"
                      required
                      error={errors.fromAccount}
                    // sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option._id} key={option._id}>
                      <ListItemText primary={`${option.accountNumber} ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})`} />
                    </ListItem>
                  )}
                />
                {errors.fromAccount ? <Typography color='error'>* From Account is required</Typography> : ""}
              </Grid>
              <Grid md={12} item>
                <CustomTextField
                  fullWidth
                  select
                  value={type}
                  label='Select Beneficiary'
                  required
                  onChange={(e) => changeBankDetails(e.target.value)}
                >
                  <MenuItem value='manual' key='manual'>Manual Entry</MenuItem>
                  <MenuItem value='frompayee' key='frompayee'>Select from Saved Payees</MenuItem>
                </CustomTextField>
              </Grid>
              {type === 'frompayee' ? (
                <Grid md={12} item>
                  <CustomAutocomplete
                    autoHighlight
                    options={beneficiary}
                    value={sendData.tobeneficiary}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    onChange={(e, data) => {
                      !data ? setErrors({ ...errors, tobeneficiary: true }) : setErrors({ ...errors, tobeneficiary: false })
                      setSendData({ ...sendData, tobeneficiary: data })
                    }}
                    ListboxComponent={List}
                    getOptionLabel={option => `${option.bank_name} - ${option.bank_account_num} (${option.currency.currency})` || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        placeholder='Please Select'
                        label="Beneficiary"
                        error={errors.tobeneficiary}
                        required
                      // sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option._id} key={option._id}>
                        <ListItemText primary={`${option.bank_name} - ${option.bank_account_num} (${option.currency.currency})`} />
                      </ListItem>
                    )}
                  />
                  {errors.tobeneficiary ? <Typography color='error'>* Beneficiary is required</Typography> : ""}
                </Grid>
              ) : ''}
              <Grid md={12} item>
                <CustomTextField
                  value={sendData.remarks}
                  name='remarks'
                  label='Remarks To Receiver / Purpose of Transaction'
                  fullWidth
                  required
                  error={errors.remarks}
                  onChange={handleInputVal}
                />
                {errors.remarks ? <Typography color='error'>*Remarks To Receiver / Purpose of Transaction is required</Typography> : ""}
              </Grid>
              <Grid md={4} item>
                <CustomAutocomplete
                  autoHighlight
                  options={sourceOfFunds}
                  value={sendData.sourcefund}
                  isOptionEqualToValue={(option, value) => option === value}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, sourcefund: true }) : setErrors({ ...errors, sourcefund: false })
                    setSendData({ ...sendData, sourcefund: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Source Of Fund'
                      label='Source Of Fund'
                      required
                      error={errors.sourcefund}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option} key={option}>
                      <ListItemText primary={`${option}`} />
                    </ListItem>
                  )}
                />
                {errors.sourcefund ? <Typography color='error'>* Source of fund is required</Typography> : ""}
              </Grid>
              <Grid md={4} item>
                <CustomTextField
                  label='Remitting Amount'
                  inputProps={{ min: (sendData.fromAccount && accountMinBalance < Number(sendData.fromAccount.balance)) ? accountMinBalance : 0, max: (sendData.fromAccount && Number(sendData.fromAccount.balance) > 0) ? sendData.fromAccount.balance : 0, step: 0.01 }}
                  fullWidth
                  type='number'
                  required
                  error={errors.amount}
                  value={sendData.amount}
                  onChange={e => {
                    Number(e.target.value) <= 0 ? setErrors({ ...errors, amount: true }) : setErrors({ ...errors, amount: false })
                    setSendData({ ...sendData, amount: e.target.value })
                  }
                  }
                />
                {errors.amount ? <Typography color='error'>* Amount must be greater than zero.</Typography> : ""}
              </Grid>
              <Grid md={4} item>
                <Tooltip placement={'top'} title={'Click here to Upload.'}>
                  <Button
                    component="label"
                    role={undefined}
                    variant="outlined"
                    tabIndex={-1}
                    disabled={isSuperAdmin(user?.permissionId._id) || (isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE === 'customers') || (!isOrgnisationCustomer(user?.permissionId._id) && !isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE == 'customers') || sendData.fromAccount?.balance < 5000}
                    sx={{ transform: 'translateY(50%)', textAlign: 'center', width: '100%' }}
                    startIcon={<CloudUploadIcon />}
                  >
                    Invoice Upload
                    <VisuallyHiddenInput
                      type="file"
                      onChange={(event: any) => {
                        setFile(event.target.files[0])
                      }}
                    />
                  </Button>
                </Tooltip>
              </Grid>
              {file ? (<Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ float: 'right', width: '100%', m: 1 }}><InsertLinkIcon />&nbsp;{file.name}</Typography>) : null}
              {sendData.fromAccount ? (
                <Grid item xs={12} sm={4} md={4} lg={4} sx={{ mb: { sm: 0, xs: 4 } }}>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commissionable Amount :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{sendData.amount}</Typography>
                  </CalcWrapper>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Billing % Fee :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{commissionFee.Payee_outward_float}</Typography>
                  </CalcWrapper>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Billing Fixed Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(commissionFee.Payee_outward_fixed).toFixed(2)}</Typography>
                  </CalcWrapper>
                  <CalcWrapper sx={{ mb: '0 !important' }}>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commission % Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{sendData.amount / 100 * Number(commissionFee.Payee_outward_float)}</Typography>
                  </CalcWrapper>
                  <CalcWrapper sx={{ mb: '0 !important' }}>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commission Fixed Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(commissionFee.Payee_outward_fixed).toFixed(2)}</Typography>
                  </CalcWrapper>
                  <Divider sx={{ my: `${theme.spacing(2)} !important` }} />
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Total Commission:</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(sendData.amount / 100 * Number(commissionFee.Payee_outward_float)) + Number(commissionFee.Payee_outward_fixed)}</Typography>
                  </CalcWrapper>
                  <CustomTextField
                    size='small'
                    label='Recipient gets'
                    fullWidth
                    sx={{ mt: 2 }}
                    type='number'
                    value={Number(sendData.amount) - Number(sendData.amount / 100 * Number(commissionFee.Payee_outward_float)) - Number(commissionFee.Payee_outward_fixed)}
                    disabled
                  />
                </Grid >
              ) : ''}
              <Grid item xs={12} md={sendData.fromAccount ? 8 : 12} lg={sendData.fromAccount ? 8 : 12} textAlign='right'>
                {/* <Box sx={{ mt: 3, width: '100%' }} textAlign={'right'}> */}
                <Button variant='contained' color='primary' onClick={onSubmit} disabled={type == "" || !msaStatus.status || isSuperAdmin(user?.permissionId._id) || (isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE === 'customers') || (!isOrgnisationCustomer(user?.permissionId._id) && !isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE == 'customers') || sendData.fromAccount?.balance <= accountMinBalance || Number(sendData.amount) <= 0}>
                  SUBMIT
                </Button>
                {/* </Box> */}
              </Grid>
              {/* </Grid> */}
            </Grid >
          </Card >
        </Grid >
      </Grid >

      <Dialog fullWidth maxWidth='sm' onClose={() => { setType('') }} open={type === 'manual'}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>Beneficiary Details</Typography>
        </DialogTitle>
        <DialogContent>
          <Box
            sx={{
              mt: 4,
              mx: 'auto',
              width: '100%',
              maxWidth: 470,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <Grid container spacing={6}>
              <Grid md={12} item>
                <CustomAutocomplete
                  autoHighlight
                  options={vaccounts}
                  value={sendData.fromAccount}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, fromAccount: true }) : setErrors({ ...errors, fromAccount: false })
                    setSendData({ ...sendData, fromAccount: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => `${option.accountNumber}  ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Please Select'
                      label="FROM ACCOUNT NUMBER"
                      required
                      error={errors.fromAccount}
                    // sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option._id} key={option._id}>
                      <ListItemText primary={`${option.accountNumber} ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})`} />
                    </ListItem>
                  )}
                />
                {errors.fromAccount ? <Typography color='error'>* From Account is required</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='tobeneficiary'
                  value={sendData.tobeneficiary}
                  placeholder='Please enter'
                  label="Beneficiary"
                  error={errors.tobeneficiary}
                  fullWidth
                  required
                  onChange={handleInputVal}
                />
                {errors.tobeneficiary ? <Typography color='error'>* Beneficiary is required</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='bank_name'
                  fullWidth
                  required
                  value={sendData.bank_name}
                  label='Beneficiary Bank Account Holder Name'
                  onChange={handleInputVal}
                  error={errors.bank_name}
                />
                {errors.bank_name ? <Typography color='error'>* Beneficiary Bank Account Holder Name is required</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='bank_account_num'
                  fullWidth
                  value={sendData.bank_account_num}
                  label='Beneficiary Bank Account Number [non-mandatory]'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='receiver_bank_name'
                  fullWidth
                  required
                  value={sendData.receiver_bank_name}
                  label='Beneficiary Receiving Bank Name'
                  onChange={handleInputVal}
                  error={errors.receiver_bank_name}
                />
                {errors.receiver_bank_name ? <Typography color='error'>* Beneficiary Receiving Bank Name is required</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='bank_country'
                  select
                  fullWidth
                  required
                  error={errors.bank_country}
                  value={sendData.bank_country}
                  label='Bank Country'
                  onChange={(e) => {
                    console.log(e, 'event....')
                    setSendData({ ...sendData, bank_country: e.target.value })
                  }}
                >
                  {Country.getAllCountries().map((bankCountry: any) => (
                    <MenuItem key={bankCountry.name} value={bankCountry.isoCode}>
                      {bankCountry.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
                {errors.bank_country ? <Typography color='error'>* Bank Country is required.</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  select
                  fullWidth
                  required
                  defaultValue={Boolean(currencyList.length) && currencyList.find(currency => currency.label === "USD")._id}
                  // value={value}
                  label='Currency'
                  // onChange={onChange}
                  error={errors.currency}
                // error={Boolean(errors.currency)}
                // {...(!errors.currency && { helperText: errors.currency.message })}
                >
                  {currencyList.map((currency: any, index: number) => (
                    <MenuItem key={index} value={currency._id}>
                      {currency.label}
                    </MenuItem>
                  ))}
                </CustomTextField>
                {errors.currency ? <Typography color='error'>* Currency is required.</Typography> : ""}
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='bic_swift'
                  fullWidth
                  required
                  value={sendData.bic_swift}
                  label='Receiving Bank Code(SWIFT, IBAN, ACH, IFSC, BSB)'
                  onChange={handleInputVal}
                  error={Boolean(errors.bic_swift)}
                  {...(errors.bic_swift && { helperText: 'Receiving Bank Code is required.' })}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  fullWidth
                  name='intermediary_bank_swift_code'
                  value={sendData.intermediary_bank_swift_code}
                  label='Intermediary Bank Code(SWIFT, IBAN, ACH, IFSC, BSB) [non-mandatory]'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid item md={12} xs={12}>
                <CustomTextField
                  name='bank_ABA'
                  fullWidth
                  value={sendData.bank_ABA}
                  label='Intermediary Bank ABA [non-mandatory]'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid item xs={12}>
                <CustomTextField
                  name='intermediary_bank_name'
                  fullWidth
                  value={sendData.intermediary_bank_name}
                  label='Intermediary Bank Name [non-mandatory]'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid item md={12} xs={12}>
                <CustomTextField
                  name='remarks'
                  value={sendData.remarks}
                  label='Remarks To Receiver / Purpose of Transaction'
                  fullWidth
                  required
                  error={Boolean(errors.remarks)}
                  onChange={handleInputVal}
                />
                {errors.remarks ? <Typography sx={{ width: '100%' }} color='error'>*Remarks To Receiver / Purpose of Transaction is required</Typography> : ""}
              </Grid>
              <Grid item md={12} xs={12}>
                <CustomAutocomplete
                  autoHighlight
                  options={sourceOfFunds}
                  value={sendData.sourcefund}
                  isOptionEqualToValue={(option, value) => option === value}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, sourcefund: true }) : setErrors({ ...errors, sourcefund: false })
                    setSendData({ ...sendData, sourcefund: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      fullWidth
                      placeholder='Source Of Fund'
                      label='Source Of Fund'
                      required
                      error={errors.sourcefund}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option} key={option}>
                      <ListItemText primary={`${option}`} />
                    </ListItem>
                  )}
                />
                {errors.sourcefund ? <Typography color='error'>* Source of fund is required</Typography> : ""}
              </Grid>
              <Grid sm={12} item>
                <CustomTextField
                  label='Remitting Amount'
                  inputProps={{ min: (sendData.fromAccount && accountMinBalance < Number(sendData.fromAccount.balance)) ? accountMinBalance : 0, max: (sendData.fromAccount && Number(sendData.fromAccount.balance) > 0) ? sendData.fromAccount.balance : 0, step: 0.01 }}
                  fullWidth
                  type='number'
                  required
                  error={errors.amount}
                  value={sendData.amount}
                  onChange={e => {
                    Number(e.target.value) <= 0 ? setErrors({ ...errors, amount: true }) : setErrors({ ...errors, amount: false })
                    setSendData({ ...sendData, amount: e.target.value })
                  }
                  }
                />
                {errors.amount ? <Typography color='error'>* Amount must be greater than zero.</Typography> : ""}
              </Grid>
              <Grid sm={12} item>
                <Tooltip placement={'top'} title={'Click here to Upload.'}>
                  <Button
                    component="label"
                    role={undefined}
                    variant="outlined"
                    tabIndex={-1}
                    disabled={isSuperAdmin(user?.permissionId._id) || (isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE === 'customers') || (!isOrgnisationCustomer(user?.permissionId._id) && !isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE == 'customers') || sendData.fromAccount?.balance <= accountMinBalance}
                    sx={{ width: '100%' }}
                    startIcon={<CloudUploadIcon />}
                  >
                    Invoice Upload
                    <VisuallyHiddenInput
                      type="file"
                      onChange={(event: any) => {
                        setFile(event.target.files[0])
                      }}
                    />
                  </Button>
                </Tooltip>
                {file ? (<Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ width: '100%' }}><InsertLinkIcon />&nbsp;{file.name}</Typography>) : null}
              </Grid>
              {sendData.fromAccount ? (
                <Grid sm={12} item>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commissionable Amount :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{sendData.amount}</Typography>
                  </CalcWrapper>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Billing % Fee :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{commissionFee.Payee_outward_float}</Typography>
                  </CalcWrapper>
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Billing Fixed Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(commissionFee.Payee_outward_fixed).toFixed(2)}</Typography>
                  </CalcWrapper>
                  <CalcWrapper sx={{ mb: '0 !important' }}>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commission % Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{sendData.amount / 100 * Number(commissionFee.Payee_outward_float)}</Typography>
                  </CalcWrapper>
                  <CalcWrapper sx={{ mb: '0 !important' }}>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Commission Fixed Fee $ :</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(commissionFee.Payee_outward_fixed).toFixed(2)}</Typography>
                  </CalcWrapper>
                  <Divider sx={{ my: `${theme.spacing(2)} !important` }} />
                  <CalcWrapper>
                    <Typography sx={{ color: '#0081fb', fontSize: '10px' }}>Total Commission:</Typography>
                    <Typography sx={{ color: '#0081fb', fontWeight: 500, fontSize: '10px' }}>{Number(sendData.amount / 100 * Number(commissionFee.Payee_outward_float)) + Number(commissionFee.Payee_outward_fixed)}</Typography>
                  </CalcWrapper>
                  <CustomTextField
                    size='small'
                    label='Recipient gets'
                    fullWidth
                    sx={{ mt: 2 }}
                    type='number'
                    value={Number(sendData.amount) - Number(sendData.amount / 100 * Number(commissionFee.Payee_outward_float)) - Number(commissionFee.Payee_outward_fixed)}
                    disabled
                  />
                </Grid>
              ) : ''}
              <Box className='demo-space-x' display='flex' justifyContent='end' sx={{ width: '100%' }}>
                <Button variant='contained' color='primary' disabled={type == "" || !msaStatus.status || isSuperAdmin(user?.permissionId._id) || (isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE === 'customers') || (!isOrgnisationCustomer(user?.permissionId._id) && !isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE == 'customers') || sendData.fromAccount?.balance <= accountMinBalance}>
                  SUBMIT
                </Button>
                <Button
                  type='reset'
                  color='error'
                  onClick={() => {
                    setType('')
                    // reset()
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Grid>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default Internationalaccounts