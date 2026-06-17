import { ChangeEvent, useContext, useEffect, useState } from 'react'

import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_vaults_va, update_vaults_va } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'

import { createVAccountParams_va, updateVAccountParams_va } from 'src/_api/vaults_va/type'
import { AccountBalanceReconciliationStatusList, getSelectValue, GroupType, ObjectGroupType, VATYPELIST } from 'src/configs'

interface VAccountData {
  accountNumber: string
  name: string
  bank: string
  swift: string
  bankAddress: string
  currency: any
  customerType: string
  groupType: string
  bankBalance: number | null
  AccountBalanceReconciliationStatus: string
  VATYPE: string
  bankpd_id: any
  org_userid: any
  correspondent_bank: string
  correspondent_swift: string
  branch:string

}

const schema = yup.object().shape({
  accountNumber: yup
    .string()
    .required('Account Number is required')
    .matches(/^[0-9]+$/, 'Only digits 0-9 are allowed'),
  // .min(8, 'Minimum Length should be greater than or equal to 8 digits')
  // .max(12, 'Maximum Length should be less than 10 digits'),
  name: yup
    .string()
    .required('Account Holder Name is required')
    // .matches(/^[A-Za-z' -]+$/, 'Only letters, hyphens, apostrophes, and spaces are allowed')
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(100, 'Maximum Length should be less than 100 characters'),
  bank: yup
    .string()
    .required('Bank Name is required')
    // .matches(/^[A-Za-z' -]+$/, 'Only letters, hyphens, apostrophes, and spaces are allowed')
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(100, 'Maximum Length should be less than 100 characters'),
  swift: yup.string().required('SWIFT code is required'),
  // .test('valid-country-code', 'Invalid country code', function (value) {
  //   if (!value) return false // SWIFT code must exist
  //   const countryCode = value.slice(4, 6) // Extract country code (positions 5 and 6)
  //   return countryCodes.includes(countryCode) // Check if the country code is valid
  // })
  // .matches(
  //   /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
  //   'Invalid SWIFT code: 4-bank code, 2-country code, 2-location code, and 3-optional branch code'
  // ),
  bankAddress: yup
    .string()
    .required('Bank Address is required')
    .matches(
      /^[A-Za-z0-9,. \-\/&]+$/,
      'Only letters, numbers, commas, periods, hyphens, slashes, and ampersands are allowed'
    )
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(200, 'Maximum Length should be less than 200 characters'),
  currency: yup.string().required('Currency is required'),
  bankBalance: yup.string().required('Bank Balance is required'),
  org_userid: yup.string().optional(),
  bankpd_id: yup.string().optional(),
  VATYPE: yup.string().optional(),
  correspondent_bank: yup.string().optional(),
  correspondent_swift: yup.string().optional(),
  branch: yup
    .string()
    .optional(),
})

const defaultValues = {
  accountNumber: '',
  name: '',
  bank: '',
  swift: '',
  bankAddress: '',
  customerType: '',
  groupType: '',
  currency: {},
  bankBalance: null,
  AccountBalanceReconciliationStatus: '',
  org_userid: '',
  bankpd_id: '',
  VATYPE: 'own',
  branch:'',
  correspondent_swift:'',
  correspondent_bank:'',
}

const CreateStatement = ({
  setData,
  update,
  item,
  handleDialogToggle,
  open,
  paginationModel,
  currencyList,
  orgUserList,
  VABankPDList,
  query
}: any) => {
  const { setLoading } = useContext(LoadingContext)
  const [groupType, setGroupType] = useState<string>('')
  const [CustomerTypes, setCustomerTypes] = useState<[]>([])
  const [customerType, setCustomerType] = useState<string>('')
  const [AccountBalanceReconciliationStatus, setAccountBalanceReconciliationStatus] = useState<string>('')

  const {
    reset,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: VAccountData) => {
    if (update) {
      const param: updateVAccountParams_va = {
        pagination: paginationModel,
        params: {
          ...data,
          id: item.id,
          groupType,
          customerType,
          AccountBalanceReconciliationStatus
        },
        query: {
          ...query,
          customerType: getSelectValue(query.customerType),
          AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
          VATYPE: getSelectValue(query.VATYPE),
          currency: getSelectValue(query.currency)
        }
      }
      setLoading(true)
      const rdata = await update_vaults_va(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: createVAccountParams_va = {
        params: {
          ...data,
          groupType,
          customerType,
          AccountBalanceReconciliationStatus
        },
        pagination: paginationModel,
        query: {
          ...query,
          customerType: getSelectValue(query.customerType),
          AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
          VATYPE: getSelectValue(query.VATYPE),
          currency: getSelectValue(query.currency)
        }
      }
      setLoading(true)
      const rdata = await create_vaults_va(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleDialogToggle()
  }

  useEffect(() => {
    if (update && item) {
      setValue('accountNumber', item.accountNumber)
      setValue('name', item.name)
      setValue('bank', item.bank)
      setValue('swift', item.swift)
      setValue('bankAddress', item.bankAddress)
      setValue('currency', item.currency_id)
      setValue('bankBalance', item?.bankBalance)
      setValue('VATYPE', item.VATYPE)
      setValue('bankpd_id', item.bankpd_id)
      setValue('org_userid', item.org_userid)
      setValue('branch', item.branch)
      setValue('correspondent_bank', item.correspondent_bank)
      setValue('correspondent_swift', item.correspondent_swift)
      setCustomerType(item.customerType)
      setGroupType(item.groupType)
      setCustomerTypes(item.groupType ? ObjectGroupType[item.groupType] : [])
      setAccountBalanceReconciliationStatus(item.AccountBalanceReconciliationStatus)
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      setValue('accountNumber', '')
      setValue('name', '')
      setValue('bank', '')
      setValue('swift', '')
      setValue('VATYPE', 'own')
      setValue('bankpd_id', '')
      setValue('org_userid', '')
      setValue('bankAddress', '')
      setValue('currency', '')
      setValue('bankBalance', null)
      setValue('branch', '')
      setValue('correspondent_bank', '')
      setValue('correspondent_swift', '')
      setCustomerType('')
      setGroupType('')
    }
  }, [open])

  return (
    <>
      <Dialog fullWidth maxWidth='sm' onClose={handleDialogToggle} open={open}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            {update ? 'Update' : 'Add New'} Own Account
          </Typography>
        </DialogTitle>
        <DialogContent
          sx={{
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Box
            sx={{
              mt: 4,
              mx: 'auto',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='org_userid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Organization'
                    onChange={onChange}
                    error={Boolean(errors.org_userid)}
                    {...(errors.org_userid && { helperText: errors.org_userid.message })}
                  >
                    {orgUserList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item._id}>
                        {item.id} {item.username}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Controller
                name='bankpd_id'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='select Bank Provider'
                    onChange={onChange}
                    error={Boolean(errors.bankpd_id)}
                    {...(errors.bankpd_id && { helperText: errors.bankpd_id.message })}
                  >
                    {VABankPDList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Controller
                name='VATYPE'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    disabled
                    sx={{ mb: 4 }}
                    label='Select VATYPE'
                    onChange={onChange}
                    error={Boolean(errors.VATYPE)}
                    {...(errors.VATYPE && { helperText: errors.VATYPE.message })}
                  >
                    {VATYPELIST.map((item: any, index: number) => (
                      <MenuItem key={index} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Controller
                name='accountNumber'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Account Number'
                    onChange={onChange}
                    placeholder='98121000'
                    error={Boolean(errors.accountNumber)}
                    {...(errors.accountNumber && { helperText: errors.accountNumber.message })}
                  />
                )}
              />
              <Controller
                name='name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Account Holder Name'
                    onChange={onChange}
                    placeholder='SPACENET TRADETECH HK LIMITED'
                    error={Boolean(errors.name)}
                    {...(errors.name && { helperText: errors.name.message })}
                  />
                )}
              />
              <Controller
                name='bank'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Bank Name'
                    onChange={onChange}
                    placeholder='PT DBS Bank Indonesia'
                    error={Boolean(errors.bank)}
                    {...(errors.bank && { helperText: errors.bank.message })}
                  />
                )}
              />
              <Controller
                name='branch'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Branch Name'
                    onChange={onChange}
                    placeholder='PT DBS Bank Indonesia'
                    error={Boolean(errors.branch)}
                    {...(errors.branch && { helperText: errors.branch.message })}
                  />
                )}
              />
              <Controller
                name='swift'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Swift Code'
                    onChange={onChange}
                    placeholder='DBSBIDJA'
                    error={Boolean(errors.swift)}
                    {...(errors.swift && { helperText: errors.swift.message })}
                  />
                )}
              />
              <Controller
                name='bankAddress'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Bank Address'
                    onChange={onChange}
                    placeholder='Capital Place Fl 15, Jl. Gatot Subroto No. 18, RT.6 / RW. 1, Kuningan, Mampang Prpt, Jakarta Selatan'
                    error={Boolean(errors.bankAddress)}
                    {...(errors.bankAddress && { helperText: errors.bankAddress.message })}
                  />
                )}
              />
              <Controller
                name='correspondent_bank'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Correspondent Bank'
                    onChange={onChange}
                    placeholder='JPMorgan Chase Bank'
                    error={Boolean(errors.correspondent_bank)}
                    {...(errors.correspondent_bank && { helperText: errors.correspondent_bank.message })}
                  />
                )}
              />
               <Controller
                name='correspondent_swift'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Correspondent Swift Address'
                    onChange={onChange}
                    placeholder='CHASUS33'
                    error={Boolean(errors.correspondent_swift)}
                    {...(errors.correspondent_swift && { helperText: errors.correspondent_swift.message })}
                  />
                )}
              />
              <Controller
                name='bankBalance'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Bank Balance'
                    onChange={onChange}
                    error={Boolean(errors.bankBalance)}
                    {...(errors.bankBalance && { helperText: errors.bankBalance.message })}
                  />
                )}
              />
              <Controller
                name='currency'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Currency'
                    onChange={onChange}
                    error={Boolean(errors.currency)}
                    {...(errors.currency && { helperText: errors.currency.message })}
                  >
                    {currencyList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <CustomTextField
                select
                fullWidth
                value={groupType}
                sx={{ mb: 4 }}
                label='Select Group Type'
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setGroupType(event.target.value)
                  setCustomerTypes(ObjectGroupType[event.target.value])
                }}
              >
                {GroupType.map((item, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>
              <CustomTextField
                select
                fullWidth
                value={customerType}
                sx={{ mb: 4 }}
                label='Select Customer Type'
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setCustomerType(event.target.value)
                }}
              >
                {CustomerTypes.map((item, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>

              <CustomTextField
                select
                fullWidth
                value={AccountBalanceReconciliationStatus}
                sx={{ mb: 4 }}
                label='Select AccountBalance Reconciliation Status'
                onChange={(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  setAccountBalanceReconciliationStatus(event.target.value)
                }}
              >
                {AccountBalanceReconciliationStatusList.map((item, i) => (
                  <MenuItem value={item} key={i}>
                    {item}
                  </MenuItem>
                ))}
              </CustomTextField>

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update' : 'Create'}
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='secondary'
                  onClick={() => {
                    handleDialogToggle()
                    reset()
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </form>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default CreateStatement
