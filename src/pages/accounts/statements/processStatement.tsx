import { useContext, useEffect, useState } from 'react'

import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem } from '@mui/material'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_statement, update_statement } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import { createStatementParams, StatementRowType, updateStatementParams } from 'src/_api/accountmanage/statements/type'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { Stack } from '@mui/system'

import dayjs, { Dayjs } from 'dayjs'

interface StatementData {
  // trxDesp2: string
  // debit: number | null
  // credit: number | null
  // runningBalance: number | null
  // openingBalance: number | null
  // ledgerBalance: number | null
  // availableBalance: number | null
  // bankDetail: string
  // clientVANumber: string
  // statementType: string
  // uetrReference: string
  // masteraccount_id: string
  billing_id: string
}

const schema = yup.object().shape({
  // trxDesp2: yup
  //   .string()
  //   .max(250, 'Maximum Length should be less than 200 characters')
  //   .trim()
  //   .required('Description is required'),
  // clientVANumber: yup
  //   .string()
  //   // .max(200, 'Maximum Length should be less than 200 characters')
  //   .trim()
  //   .required('Client VA Number is required'),
  // statementType: yup
  //   .string()
  //   // .max(200, 'Maximum Length should be less than 200 characters')
  //   .trim()
  //   .required('Statement Type is required'),
  // uetrReference: yup
  //   .string()
  //   // .max(200, 'Maximum Length should be less than 200 characters')
  //   .trim()
  //   .required('UETR Reference is required'),
  // bankDetail: yup
  //   .string()
  //   .max(200, 'Maximum Length should be less than 200 characters')
  //   .trim()
  //   .required('Bank Account Detail is required'),
  // debit: yup
  //   .number()
  //   .required('Debit is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Debit value is greater than or equal to zero')
  //   .test('len', 'Debit value should have less than 20 digits', value => {
  //     // Ensure the value is defined and is a valid number
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     // Check if the number of digits is less than 20
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Debit can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     // Check if the number has at most 2 decimal places
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  // credit: yup
  //   .number()
  //   .required('Credit is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Credit value is greater than or equal to zero')
  //   .test('len', 'Credit value should have less than 20 digits', value => {
  //     // Ensure the value is defined and is a valid number
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     // Check if the number of digits is less than 20
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Credit can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     // Check if the number has at most 2 decimal places
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  // runningBalance: yup
  //   .number()
  //   .typeError('Must be a valid number')
  //   .required('Running Balance is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Running Balance value is greater than or equal to zero')
  //   .test('len', 'Running Balance should have less than 20 digits', value => {
  //     // Ensure the value is defined and is a valid number
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     // Check if the number of digits is less than 20
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Running Balance can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     // Check if the number has at most 2 decimal places
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  // openingBalance: yup
  //   .number()
  //   .typeError('Must be a valid number')
  //   .required('Opening Balance is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Opening Balance value is greater than or equal to zero')
  //   .test('len', 'Opening Balance should have less than 20 digits', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Opening Balance can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  // ledgerBalance: yup
  //   .number()
  //   .typeError('Must be a valid number')
  //   .required('Ledger Balance is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Ledger Balance value is greater than or equal to zero')
  //   .test('len', 'Ledger Balance should have less than 20 digits', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Ledger Balance can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  // availableBalance: yup
  //   .number()
  //   .typeError('Must be a valid number')
  //   .required('Available Balance is required')
  //   .transform((value, originalValue) => {
  //     return originalValue === '' ? null : value
  //   })
  //   .min(0, 'Available Balance value is greater than or equal to zero')
  //   .test('len', 'Available Balance should have less than 20 digits', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value (optional field)
  //     }
  //     return value.toString().replace('-', '').length < 20
  //   })
  //   .test('decimal-places', 'Available Balance can have at most 2 decimal places', value => {
  //     if (value === undefined || value === null) {
  //       return true // Pass the test if no value
  //     }
  //     const decimalPart = value.toString().split('.')[1]
  //     return !decimalPart || decimalPart.length <= 2
  //   }),
  billing_id: yup.string().required('Bank is required'),
  // masteraccount_id: yup.string().required('ORG is required')
})

const defaultValues = {
  // trxDesp2: '',
  // debit: null,
  // credit: null,
  // runningBalance: null,
  // openingBalance: null,
  // ledgerBalance: null,
  // availableBalance: null,
  // bankDetail: '',
  // clientVANumber: '',
  // uetrReference: '',
  // statementType: '',
  // masteraccount_id: '',
  billing_id: ''
}

const CreateStatement = ({
  setData,
  update,
  item,
  handleDialogToggle,
  open,
  paginationModel,
  masterAccountst,
  bankAccounts,
  billingorglist
}: any) => {
  const { setLoading } = useContext(LoadingContext)

  const [date, setDate] = useState<Dayjs>(dayjs())
  const [valueDate, setValueDate] = useState<Dayjs>(dayjs())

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

  const onSubmit = async (data: StatementData) => {
    // if (update) {
    //   const param: updateStatementParams = {
    //     pagination: paginationModel,
    //     params: {
    //       ...data,
    //       trxDesp1: 'TRANSFER',
    //       date: date.toDate(),
    //       valueDate: valueDate.toDate(),
    //       id: item.id
    //     }
    //   }
    //   setLoading(true)
    //   const rdata = await update_statement(param)
    //   setLoading(false)
    //   if (rdata.status) {
    //     toast.success('successfully updated.')
    //     setData(rdata.data)
    //   }
    // } else {
    //   const param: createStatementParams = {
    //     params: {
    //       ...data,
    //       trxDesp1: 'TRANSFER',
    //       date: date ? date.toDate() : null,
    //       valueDate: valueDate ? valueDate.toDate() : null
    //     },
    //     pagination: paginationModel
    //   }
    //   setLoading(true)
    //   const rdata = await create_statement(param)
    //   setLoading(false)
    //   if (rdata.status) {
    //     toast.success('successfully created.')
    //     setData(rdata.data)
    //   }
    // }
    // handleDialogToggle()
  }

  useEffect(() => {
    if (update && item) {
      // setDate(dayjs(item.date))
      // setValueDate(dayjs(item.valueDate))
      // setValue('trxDesp2', item.trxDesp2)
      // setValue('debit', item.debit)
      // setValue('credit', item.credit)
      // setValue('runningBalance', item.runningBalance)
      // setValue('openingBalance', item.openingBalance)
      // setValue('ledgerBalance', item.ledgerBalance)
      // setValue('availableBalance', item.availableBalance)
      // setValue('bankDetail', item.bankDetail)
      // setValue('clientVANumber', item.clientVANumber)
      // setValue('uetrReference', item.uetrReference)
      // setValue('statementType', item.statementType)
      // setValue('masteraccount_id', item.masteraccount_id?._id)
      setValue('billing_id', item.billing_id?._id)
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      // setDate(dayjs())
      // setValueDate(dayjs())
      // setValue('trxDesp2', '')
      // setValue('debit', 0)
      // setValue('credit', 0)
      // setValue('runningBalance', 0)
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
           Process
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
            <form onSubmit={handleSubmit(onSubmit)} style={{width:"100%"}}>
              <Controller
                name='billing_id'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Bank'
                    onChange={onChange}
                    error={Boolean(errors.billing_id)}
                    {...(errors.billing_id && { helperText: errors.billing_id.message })}
                  >
                    {billingorglist.map((item: any, index: number) => (
                      <MenuItem key={index} value={item._id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
            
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
