import { useContext, useEffect, useState } from 'react'

import {
  Typography,
  DialogTitle,
  DialogContent,
  Dialog,
  Button,
  Box,
  MenuItem,
  ListItem,
  ListItemText,
  List
} from '@mui/material'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_profileprice, getAllServices, update_profileprice } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import { ProfilePriceRowType } from 'src/_api/organization/profile/type'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'

interface PriceData {
  name: string
  currency: string
  percentFee_buy: number
  fixedFee_buy: number
  fixedFee_sell: number
  percentFee_sell: number
  description: string
  endeavor_name: any
}

const schema = yup.object().shape({
  name: yup
    .string()
    .required('Fee name is required')
    .min(10, 'Fee name length should be greater than 10')
    .max(100, 'Fee name length should be less than 100')
    .trim(),
  currency: yup.string().required(),
  endeavor_name: yup.object().required(),
  fixedFee_buy: yup
    .number()
    .min(0, 'Fixed fee value is greater than or equal to zero')
    .max(999999, 'Maximum might be 6 total digits')
    .required('Fixed Fee is required')
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value
    }),
  percentFee_buy: yup
    .number()
    .min(0, 'Percent fee is greater than or equal to zero')
    .max(99, 'Maximum might be 6 total digits')
    .required('Percent Fee is required')
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value
    }),
  fixedFee_sell: yup
    .number()
    .min(0, 'Fixed fee value is greater than or equal to zero')
    .max(999999, 'Maximum might be 6 total digits')
    .required('Fixed Fee is required')
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value
    }),
  percentFee_sell: yup
    .number()
    .min(0, 'Percent fee is greater than or equal to zero')
    .max(99, 'Maximum might be 6 total digits')
    .required('Percent Fee is required')
    .transform((value, originalValue) => {
      return originalValue === '' ? null : value
    }),
  description: yup.string().nullable()
})

const defaultValues = {
  name: '',
  currency: '',
  percentFee_sell: 0,
  fixedFee_sell: 0,
  percentFee_buy: 0,
  fixedFee_buy: 0,
  description: '',
  pspName: '',
  endeavor_name: {}
}

const CreatePrice = ({ setData, update, item, handleDialogToggle, open, currencyList, IBANBankList, pagination }: any) => {
  const { setLoading } = useContext(LoadingContext)

  const [pspList, setPspList] = useState<any[]>([])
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

  const onSubmit = async (data: PriceData) => {
    if (update) {
      const param: ProfilePriceRowType = {
        ...data,
        id: item.id,
        endeavor_name: data.endeavor_name.id
      }
      setLoading(true)
      const rdata = await update_profileprice({params:param,  pagination})
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: ProfilePriceRowType = data
      setLoading(true)
      const rdata = await create_profileprice({params:{ ...param, endeavor_name: data.endeavor_name.id }, pagination})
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
      setValue('name', item.name)
      setValue('currency', item.currency.id)
      setValue('percentFee_sell', item.percentFee_sell)
      setValue('fixedFee_sell', item.fixedFee_sell)
      setValue('percentFee_buy', item.percentFee_buy)
      setValue('fixedFee_buy', item.fixedFee_buy)
      setValue('description', item.description)
      setValue('pspName', item.pspName)
      setValue('endeavor_name', item.endeavor_name)
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      setValue('name', '')
      setValue('currency', '')
      setValue('percentFee_sell', 0)
      setValue('fixedFee_sell', 0)
      setValue('percentFee_buy', 0)
      setValue('fixedFee_buy', 0)
      setValue('description', '')
      setValue('pspName', '')
      setValue('endeavor_name', {})
    }
  }, [open])

  useEffect(() => {
    const sdata = getAllServices().then(sdata => {
      if (sdata.status) {
        setPspList(sdata.data)
      }
    })
  }, [])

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
            {update ? 'Update' : 'Add New'} Price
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
                name='pspName'
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    select
                    value={value}
                    sx={{ mb: 4 }}
                    label='PSP Name'
                    onChange={onChange}
                    placeholder='PSP Name'
                    error={Boolean(errors['pspName'])}
                    {...(errors['pspName'] && {
                      helperText: errors['pspName']?.message
                    })}
                  >
                    {pspList.map((em: any, index: number) => (
                      <MenuItem key={index} value={em.pspName} style={{ textTransform: 'capitalize' }}>
                        {em.pspName}
                      </MenuItem>
                    ))}
                  </CustomTextField>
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
                    label='Service Fee Name'
                    onChange={onChange}
                    placeholder=''
                    error={Boolean(errors.name)}
                    {...(errors.name && { helperText: errors.name.message })}
                  />
                )}
              />
              {/* <Controller
                name='endeavor_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Endeavor Name'
                    onChange={onChange}
                    placeholder=''
                    error={Boolean(errors.endeavor_name)}
                    {...(errors.endeavor_name && { helperText: errors.endeavor_name.message })}
                  />
                )}
              /> */}

              <Controller
                name='endeavor_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='Endeavor Name'
                    options={IBANBankList}
                    value={value}
                    isOptionEqualToValue={(option: any, value) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={(option: any) => option.pro_name || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='Endeavor Name'
                        placeholder='Endeavor Name'
                        error={Boolean(errors['endeavor_name'])}
                        {...(errors['endeavor_name'] && {
                          helperText: errors['endeavor_name']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.id}>
                        <ListItemText primary={`${option.pro_name}, ${option.pspName?.name} ${option.cross_border_bank? `, ${option.cross_border_bank.bank_name}`: ""},${option.vir_acc_num?.accountNumber}`} />
                      </ListItem>
                    )}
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
                    label='Select Fee Currency'
                    onChange={onChange}
                    error={Boolean(errors.currency)}
                    {...(errors.currency && { helperText: errors.currency.message })}
                  >
                    {currencyList.map((item: any, index: number) => (
                      <MenuItem value={item.value} key={index} selected={item.value == value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
              <Typography textAlign={'center'}>Buy Rate</Typography>
              <Controller
                name='fixedFee_buy'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Fixed Fee'
                    onChange={onChange}
                    placeholder='e.x 10$'
                    error={Boolean(errors.fixedFee_buy)}
                    {...(errors.fixedFee_buy && { helperText: errors.fixedFee_buy.message })}
                  />
                )}
              />
              <Controller
                name='percentFee_buy'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Percent Fee'
                    onChange={onChange}
                    placeholder='e.x 10$'
                    error={Boolean(errors.percentFee_buy)}
                    {...(errors.percentFee_buy && { helperText: errors.percentFee_buy.message })}
                  />
                )}
              />
              <Typography textAlign={'center'}>Sell Rate</Typography>
              <Controller
                name='fixedFee_sell'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Fixed Fee'
                    onChange={onChange}
                    placeholder='e.x 10$'
                    error={Boolean(errors.fixedFee_sell)}
                    {...(errors.fixedFee_sell && { helperText: errors.fixedFee_sell.message })}
                  />
                )}
              />
              <Controller
                name='percentFee_sell'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Percent Fee'
                    onChange={onChange}
                    placeholder='e.x 10%'
                    error={Boolean(errors.percentFee_sell)}
                    {...(errors.percentFee_sell && { helperText: errors.percentFee_sell.message })}
                  />
                )}
              />
              <Controller
                name='description'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Fee Description'
                    onChange={onChange}
                    placeholder='Note'
                    error={Boolean(errors.description)}
                    {...(errors.description && { helperText: errors.description.message })}
                  />
                )}
              />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update Pricing' : 'Create Pricing'}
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

export default CreatePrice
