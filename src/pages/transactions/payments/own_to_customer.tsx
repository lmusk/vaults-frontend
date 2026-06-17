// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, use, useCallback, useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertLinkIcon from '@mui/icons-material/InsertLink';

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { useAuth, useLoading } from 'src/hooks/useAuth'
import styled from '@emotion/styled'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { IconButton, List, ListItem, ListItemText, MenuItem, Tooltip } from '@mui/material'
import { create_masterstatement_with_owntocustomer, create_masterstatement_with_payment, create_masterstatement_with_vatova, getAllPayees, getHomeData, getMinAccountBalance, getWalletbalance_byvaaccountid } from 'src/_api'
import { apidomain, isOrgnisationCustomer } from 'src/configs'
import dayjs, { Dayjs } from 'dayjs'
import toast from 'react-hot-toast'
import { createStatementParamsWithStablecoin } from 'src/_api/accountmanage/masterstatements/type'
import { check_doc_status } from 'src/_api/mss_aggrement'
import Link from '@mui/material/Link';

const OwnToCustomer = () => {
  const { user } = useAuth()
  const { setLoading } = useLoading()
  const sourceOfFunds = ['Salary/Employment Income', 'Business Income', 'Savings', 'Gift/Inheritance', 'Loan or Credit', 'Investment Returns', 'Government Assistance', 'Pension/Retirement Funds', 'Sale of Property/Assets', 'Foreign Remittance', 'Dividend Payments', 'Rental Income', 'Royalties', 'Insurance Claims', 'Refunds/Returns', 'Crowdfunding/Donations', 'Currency Transactions', 'Sale of Shares/Stocks']
  const [file, setFile] = useState<any>(null)
  const [ownVaccounts, setOwnVAccounts] = useState<any>([])
  const [customerVaccounts, setCustomerVAccounts] = useState<any>([])
  const [balance, setBalance] = useState(0);
  const [date, setDate] = useState<Dayjs>(dayjs())
  const [accountMinBalance, setAccoutMinBalance] = useState<number>(0)
  const [msaStatus, setMSAStatus] = useState<any>({
    status: true,
    org_admin_email: ''
  })
  const [sendData, setSendData] = useState<any>({
    fromAccount: null,
    toAccount: null,
    remarks: '',
    amount: 0,
  })
  const [errors, setErrors] = useState<any>({
    fromAccount: false,
    toAccount: false,
    remarks: false,
    amount: false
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
    getHomeData().then(async rdata => {
      if (rdata.status) {
        let ownAccounts = await rdata.data.accounts.filter(function (accounts: any) {
          return accounts.VATYPE === "own";
        });
        let customerAccounts = await rdata.data.accounts.filter(function (accounts: any) {
          return accounts.VATYPE === "customers";
        });
        setOwnVAccounts(ownAccounts)
        setCustomerVAccounts(customerAccounts)
      }
    })
    check_doc_status().then(async result => {
      if (result.status) {
        setMSAStatus(result.data)
      }
    });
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
      return
    }
    setLoading(true)
    // get_vawalletbalance()
    getMinAccountBalance(sendData.fromAccount?._id).then(result => {
      if (result.status) setAccoutMinBalance(result.data)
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
    if (!sendData.fromAccount || !sendData.toAccount || !sendData.remarks || Number(sendData.amount) <= 0) {
      let hasError: any = {}
      Object.keys(sendData).map(key => !sendData[key] ? hasError[key] = true : '')
      setErrors({ ...errors, ...hasError })
      return
    }
    // if (!file) {
    //   toast.error('Please select a file to upload')
    //   return
    // }
    if (file) {
      const data: any = {
        // runningBalance: 0,
        runningBalance: Number(balance) + Number(sendData.amount) * -1,
        debit: sendData.amount,
        trxDesp2: `${sendData.amount} ${sendData.fromAccount.currency} _${sendData.remarks} ${date.toDate()} _`,
        date: date ? date.toDate() : null,
        va_accountid: sendData.fromAccount._id,
        to_accountid: sendData.toAccount._id,
        remitting_party_name: sendData.toAccount.name,
        remitting_party_name1: sendData.fromAccount.name,
        trxDesp1: 'TRANSFER',
        credit: 0,
      }
      const formData = new FormData();
      Object.keys(data).map((key) => {
        formData.append(key, data[key]);
        return key;
      });
      formData.append('files', file)
      setLoading(true)
      const rdata = await create_masterstatement_with_owntocustomer(formData)
      if (rdata.data.data === 'success') {
        toast.success(rdata.data.message)
        setSendData({
          ...sendData,
          fromAccount: null,
          toAccount: null,
          remarks: '',
          amount: 0,
        })
        setErrors({
          ...errors,
          fromAccount: false,
          toAccount: false,
          remarks: false,
        })
      } else toast.error(rdata.data.message)
      setLoading(false)
    } else {
      const forFromAccount: createStatementParamsWithStablecoin = {
        // runningBalance: Number(balance) + Number(sendData.amount) * -1,
        runningBalance: 0,
        debit: sendData.amount,
        trxDesp2: `${sendData.amount} ${sendData.fromAccount.currency} _${sendData.remarks} ${date.toDate()} _${sendData.fromAccount.accountNumber} - ${sendData.fromAccount.name} TO ${sendData.toAccount.accountNumber} - ${sendData.toAccount.name}`,
        // date: date ? date.toDate() : null,
        date: date ? date.toDate() : null,
        va_accountid: sendData.fromAccount._id,
        to_accountid: sendData.toAccount._id,
        remitting_party_name: sendData.toAccount.name,
        trxDesp1: 'TRANSFER',
        credit: 0,
      }
      const forToAccount: createStatementParamsWithStablecoin = {
        // runningBalance: Number(balance) + Number(sendData.amount) * -1,
        runningBalance: 0,
        debit: 0,
        trxDesp2: `${sendData.amount} ${sendData.fromAccount.currency} _${sendData.remarks} ${date.toDate()} _${sendData.toAccount.accountNumber} - ${sendData.toAccount.name} TO ${sendData.fromAccount.accountNumber} - ${sendData.fromAccount.name}`,
        date: date ? date.toDate() : null,
        va_accountid: sendData.toAccount._id,
        to_accountid: sendData.fromAccount._id,
        remitting_party_name: sendData.fromAccount.name,
        trxDesp1: 'TRANSFER',
        credit: sendData.amount,
      }
      setLoading(true)
      const rdata = await create_masterstatement_with_vatova(forFromAccount, forToAccount)
      if (rdata.status) {
        toast.success(rdata.message)
        setSendData({
          ...sendData,
          fromAccount: null,
          toAccount: null,
          reason: null,
          amount: 0,
        })
        setErrors({
          ...errors,
          fromAccount: false,
          toAccount: false,
          reason: false,
          amount: false
        })
      }
      setLoading(false)
    }
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Payments / Transfer of funds from the Bank Virtual Account to the Customer's Virtual Account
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
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={12} item>
                <CustomAutocomplete
                  autoHighlight
                  options={ownVaccounts}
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
                      sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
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
                <CustomAutocomplete
                  autoHighlight
                  options={customerVaccounts}
                  value={sendData.toAccount}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, toAccount: true }) : setErrors({ ...errors, toAccount: false })
                    setSendData({ ...sendData, toAccount: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => `${option.accountNumber}  ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Please Select'
                      label="TO ACCOUNT NUMBER"
                      required
                      error={errors.toAccount}
                      sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option._id} key={option._id}>
                      <ListItemText primary={`${option.accountNumber} ${option.name} (${option.balance ? Number.parseFloat(option.balance).toFixed(2) : 0} ${option.currency})`} />
                    </ListItem>
                  )}
                />
                {errors.toAccount ? <Typography color='error'>* To Account is required</Typography> : ""}
              </Grid>
              <Grid md={12} item>
                <CustomTextField
                  value={sendData.remarks}
                  label='Remarks To Receiver / Purpose of Transaction'
                  fullWidth
                  required
                  error={errors.remarks}
                  onChange={e => {
                    !e.target.value ? setErrors({ ...errors, remarks: true }) : setErrors({ ...errors, remarks: false })
                    setSendData({ ...sendData, remarks: e.target.value })
                  }}
                />
                {errors.remarks ? <Typography color='error'>*Remarks To Receiver / Purpose of Transaction is required</Typography> : ""}
              </Grid>
              <Grid md={6} item>
                <CustomTextField
                  label='Remitting Amount'
                  fullWidth
                  inputProps={{ min: 0, max: (sendData.fromAccount && Number(sendData.fromAccount.balance) > 0) ? sendData.fromAccount.balance : 0, step: 0.01 }}
                  type='number'
                  error={errors.amount}
                  value={sendData.amount}
                  onChange={e => {
                    Number(e.target.value) <= 0 ? setErrors({ ...errors, amount: true }) : setErrors({ ...errors, amount: false })
                    setSendData({ ...sendData, amount: e.target.value })
                  }
                  }
                />
                {errors.amount ? <Typography color='error'>* Amuont must be greater than zero.</Typography> : ""}
              </Grid>
              <Grid md={6} item>
                <Tooltip placement={'top'} title={'Click here to Upload.'}>
                  <Button
                    component="label"
                    role={undefined}
                    variant="outlined"
                    tabIndex={-1}
                    sx={{ transform: 'translateY(50%)', textAlign: 'center', width: '100%' }}
                    startIcon={<CloudUploadIcon />}
                  >
                    Invoice Upload  ( <span style={{ fontSize: '11px' }}>Non-Mandatory</span>)
                    <VisuallyHiddenInput
                      type="file"
                      onChange={(event: any) => {
                        setFile(event.target.files[0])
                      }}
                    />
                  </Button>
                </Tooltip>
              </Grid>
              {file ? (<Typography color='primary' display={'flex'} alignItems={'center'} justifyContent={'end'} sx={{ float: 'right', width: '100%', m: 1 }}><InsertLinkIcon />&nbsp;{file.name} &nbsp; <Tooltip placement='top' title='cancel file'>
                <IconButton color='primary' onClick={() => setFile(null)}>
                  <Icon icon='tabler:cancel' />
                </IconButton>
              </Tooltip></Typography>) : null}
              <Box sx={{ mt: 3, width: '100%' }} textAlign={'right'}>
                <Button variant='contained' color='primary' onClick={onSubmit} disabled={!msaStatus.status || !sendData.fromAccount?.balance || sendData.fromAccount?.balance < 0 || !user?.is_kyc_completed || Number(sendData.amount) <= 0 || sendData.fromAccount?.balance <= accountMinBalance}>
                  SUBMIT
                </Button>
              </Box>
            </Grid>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default OwnToCustomer