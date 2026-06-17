// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, use, useCallback, useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { useAuth, useLoading } from 'src/hooks/useAuth'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { List, ListItem, ListItemText, MenuItem, Tooltip } from '@mui/material'
import { create_masterstatement_with_payment, create_masterstatement_with_stablecoin, getAllPayees, getHomeData, getMinAccountBalance, getWalletbalance_byvaaccountid } from 'src/_api'
import dayjs, { Dayjs } from 'dayjs'
import toast, { Toaster } from 'react-hot-toast'
import { createStatementParamsWithStablecoin } from 'src/_api/accountmanage/masterstatements/type'
import { isOrgnisationAdmin, isOrgnisationCustomer, isSuperAdmin } from 'src/configs'
import { check_doc_status } from 'src/_api/mss_aggrement'
import Link from '@mui/material/Link';

const walllets = ['BTC', 'ETH', 'TRX', 'USDC', 'USDT-TRX20', 'USDT-ERC20']

const StableCoins = () => {
  const { user } = useAuth()
  const { setLoading } = useLoading()
  const [file, setFile] = useState<any>(null)
  const [vaccounts, setVAccounts] = useState<any>([])
  const [balance, setBalance] = useState(0);
  const [date, setDate] = useState<Dayjs>(dayjs())
  const [accountMinBalance, setAccoutMinBalance] = useState<number>(0)
  const [msaStatus, setMSAStatus] = useState<any>({
    status: true,
    org_admin_email: ''
  })
  const [sendData, setSendData] = useState<any>({
    fromAccount: null,
    cryptoAccount: null,
    messagetobeneficiary: '',
    walletId: '',
    amount: 0,
  })
  const [errors, setErrors] = useState<any>({
    fromAccount: false,
    cryptoAccount: false,
    messagetobeneficiary: false,
    walletId: false,
    amount: false
  })

  useEffect(() => {
    getHomeData().then(rdata => {
      if (rdata.status) setVAccounts(rdata.data.accounts)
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

  const onSubmit = async () => {
    if (!sendData.fromAccount || !sendData.cryptoAccount || !sendData.messagetobeneficiary || !sendData.walletId || Number(sendData.amount) <= 0) {
      let hasError: any = {}
      Object.keys(sendData).map(key => (!sendData[key]) ? hasError[key] = true : '')
      setErrors({ ...errors, ...hasError })
      return
    }

    const data: createStatementParamsWithStablecoin = {
      // runningBalance: Number(balance) + Number(sendData.amount) * -1,
      runningBalance: 0,
      debit: sendData.amount,
      trxDesp2: `${sendData.amount} ${sendData.fromAccount.currency} _${sendData.messagetobeneficiary} ${date.toDate()} _${sendData.fromAccount.accountNumber} - ${sendData.fromAccount.name} TO ${sendData.walletId}`,
      transaction_reference: sendData.cryptoAccount,
      date: date ? date.toDate() : null,
      va_accountid: sendData.fromAccount._id,
      remitting_party_name: sendData.walletId,
      trxDesp1: 'TRANSFER',
      credit: 0,
    }

    setLoading(true)
    const rdata = await create_masterstatement_with_stablecoin(data)
    if (rdata.status) {
      toast.success(rdata.message)
      setSendData({
        ...sendData,
        fromAccount: null,
        cryptoAccount: null,
        messagetobeneficiary: '',
        walletId: '',
        amount: 0,
      })
      setErrors({
        ...errors,
        fromAccount: false,
        cryptoAccount: false,
        messagetobeneficiary: false,
        walletId: false,
        amount: false
      })
    }
    setLoading(false)
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Payments / To Stable Coins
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
                  options={walllets}
                  value={sendData.cryptoAccount}
                  isOptionEqualToValue={(option, value) => option === value}
                  onChange={(e, data) => {
                    !data ? setErrors({ ...errors, cryptoAccount: true }) : setErrors({ ...errors, cryptoAccount: false })
                    setSendData({ ...sendData, cryptoAccount: data })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      placeholder='Please Select'
                      label="Wallets / Crypto Accounts"
                      error={errors.cryptoAccount}
                      required
                      sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option} key={option}>
                      <ListItemText primary={option} />
                    </ListItem>
                  )}
                />
                {errors.cryptoAccount ? <Typography color='error'>* wallets / crypto accounts is required</Typography> : ""}
              </Grid>
              <Grid md={12} item>
                <CustomTextField
                  value={sendData.remarks}
                  label='Message To Beneficiary'
                  fullWidth
                  required
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                  error={errors.messagetobeneficiary}
                  onChange={e => {
                    !e.target.value ? setErrors({ ...errors, messagetobeneficiary: true }) : setErrors({ ...errors, messagetobeneficiary: false })
                    setSendData({ ...sendData, messagetobeneficiary: e.target.value })
                  }}
                />
                {errors.messagetobeneficiary ? <Typography color='error'>*Message To Beneficiary is required</Typography> : ""}
              </Grid>
              <Grid md={6} item>
                <CustomTextField
                  value={sendData.walletId}
                  label='Account / Wallet Id'
                  fullWidth
                  required
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                  error={errors.walletId}
                  onChange={e => {
                    !e.target.value ? setErrors({ ...errors, walletId: true }) : setErrors({ ...errors, walletId: false })
                    setSendData({ ...sendData, walletId: e.target.value })
                  }}
                />
                {errors.walletId ? <Typography color='error'>*Account / Wallet Id is required</Typography> : ""}
              </Grid>
              <Grid md={6} item>
                <CustomTextField
                  label='Remitting Amount'
                  fullWidth
                  inputProps={{ min: 0, max: (sendData.fromAccount && Number(sendData.fromAccount.balance) > 0) ? sendData.fromAccount.balance : 0, step: 0.01 }}
                  required
                  sx={{ "& .MuiFormLabel-asterisk": { color: "red" } }}
                  error={errors.amount}
                  type='number'
                  value={sendData.amount}
                  onChange={e => {
                    Number(e.target.value) <= 0 ? setErrors({ ...errors, amount: true }) : setErrors({ ...errors, amount: false })
                    setSendData({ ...sendData, amount: e.target.value })
                  }
                  }
                />
                {errors.amount ? <Typography color='error'>* Amuont must be greater than zero.</Typography> : ""}
              </Grid>
              <Box sx={{ mt: 3, width: '100%' }} textAlign={'right'}>
                <Button variant='contained' color='primary' onClick={onSubmit} disabled={!msaStatus.status || isSuperAdmin(user?.permissionId._id) || (isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE === 'customers') || (!isOrgnisationCustomer(user?.permissionId._id) && !isOrgnisationAdmin(user?.permissionId._id) && sendData.fromAccount?.VATYPE == 'customers') || sendData.fromAccount?.balance <= 0 || Number(sendData.amount) <= 0 || sendData.fromAccount?.balance <= accountMinBalance}>
                  SUBMIT
                </Button>
              </Box>
              {/* </Grid> */}
            </Grid>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default StableCoins