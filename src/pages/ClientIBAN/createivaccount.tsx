import { ChangeEvent, useContext, useEffect, useState } from 'react'

import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_vaccount, update_vaccount } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'

import { createVAccountParams, updateVAccountParams } from 'src/_api/vaccountmanage/type'
import { getCodes } from 'country-list'
import { GroupType, ObjectGroupType } from 'src/configs'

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
}

const countryCodes = getCodes()

const schema = yup.object().shape({
  accountNumber: yup
    .string()
    .required('Account Number is required')
    .matches(/^[0-9]+$/, 'Only digits 0-9 are allowed')
    .min(8, 'Minimum Length should be greater than or equal to 8 digits')
    .max(12, 'Maximum Length should be less than 10 digits'),
  name: yup
    .string()
    .required('Account Holder Name is required')
    .matches(/^[A-Za-z' -]+$/, 'Only letters, hyphens, apostrophes, and spaces are allowed')
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(100, 'Maximum Length should be less than 100 characters'),
  bank: yup
    .string()
    .required('Bank Name is required')
    .matches(/^[A-Za-z' -]+$/, 'Only letters, hyphens, apostrophes, and spaces are allowed')
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(100, 'Maximum Length should be less than 100 characters'),
  swift: yup
    .string()
    .required('SWIFT code is required')
    .test('valid-country-code', 'Invalid country code', function (value) {
      if (!value) return false // SWIFT code must exist
      const countryCode = value.slice(4, 6) // Extract country code (positions 5 and 6)
      return countryCodes.includes(countryCode) // Check if the country code is valid
    })
    .matches(
      /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/,
      'Invalid SWIFT code: 4-bank code, 2-country code, 2-location code, and 3-optional branch code'
    ),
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
  bankBalance: yup.string().required('Bank Balance is required')
  // groupType: yup.string().required('Group Type is required'),
  // customerType: yup.string().required('Customer Type is required'),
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
  bankBalance: null
}

const CreateStatement = ({ setData, update, item, handleDialogToggle, open, paginationModel, currencyList, query }: any) => {
  const { setLoading } = useContext(LoadingContext)
  const [groupType, setGroupType] = useState<string>('')
  const [CustomerTypes, setCustomerTypes] = useState<[]>([])
  const [customerType, setCustomerType] = useState<string>('')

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
      const param: updateVAccountParams = {
        pagination: paginationModel,
        params: {
          ...data,
          id: item.id,
          groupType,
          customerType
        },
      }
      setLoading(true)
      const rdata = await update_vaccount(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: createVAccountParams = {
        params: {
          ...data,
          groupType,
          customerType
        },
        pagination: paginationModel
      }
      setLoading(true)
      const rdata = await create_vaccount(param)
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
      // setValue('customerType', item.customerType)
      // setValue('groupType', item.groupType)
      setValue('bankAddress', item.bankAddress)
      setValue('currency', item?.currency?.id)
      setValue('bankBalance', item?.bankBalance)
      setCustomerType(item.customerType)
      setGroupType(item.groupType)
      setCustomerTypes(item.groupType ? ObjectGroupType[item.groupType] : [])
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      setValue('accountNumber', '')
      setValue('name', '')
      setValue('bank', '')
      setValue('swift', '')
      // setValue('customerType', '')
      // setValue('groupType', '')
      setValue('bankAddress', '')
      setValue('currency', '')
      setValue('bankBalance', null)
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
            {update ? 'Update' : 'Add New'} Account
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
