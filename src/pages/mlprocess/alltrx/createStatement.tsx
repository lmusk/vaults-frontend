import { useContext, useEffect, useState } from 'react'

import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem, List, ListItem, ListItemText } from '@mui/material'

import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_masterstatement, getWalletbalance_byvaaccountid, update_masterstatement } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import { updateStatementParams, createStatementParams } from 'src/_api/accountmanage/masterstatements/type'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { Stack } from '@mui/system'

import dayjs, { Dayjs } from 'dayjs'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { useGridParamsApi } from '@mui/x-data-grid/internals'

interface StatementData {
  trxDesp1: string;
  trxDesp2: string;
  credit: Number;
  debit: Number;
  runningBalance: Number;
  va_accountid: any;
  remarks: String;
  remitting_party_name: String;
  customer_uetr: String;
  customer_reference: String;
  transaction_reference: String;
  typeof_transaction: String;
  typeof_transactionid: any
  processedstatus?: string;
  // date: Date,
  // valueDate: Date
}

// const schema = yup.object().shape({
//   trxDesp2: yup
//     .string()
//     .max(250, 'Maximum Length should be less than 200 characters')
//     .trim()
//     .required('Description is required'),
// })

const defaultValues = {
  trxDesp1: '',
  trxDesp2: '',
  credit: 0,
  debit: 0,
  runningBalance: 0,
  va_accountid: null,
  remarks: '',
  remitting_party_name: '',
  customer_uetr: '',
  customer_reference: '',
  transaction_reference: '',
  typeof_transaction: '',
  typeof_transactionid: null,
  processedstatus: ''
  // date: new Date(),
  // valueDate: new Date()
}

const CreateStatement = ({
  setData,
  update,
  item,
  handleDialogToggle,
  open,
  paginationModel,
  typeofTrxs,
  bankAccounts,
  query,
}: any) => {
  const { setLoading } = useContext(LoadingContext)

  const [date, setDate] = useState<Dayjs>(dayjs())
  const [valueDate, setValueDate] = useState<Dayjs>(dayjs())
  const [va_accountid, setVa_accountid] = useState("");
  const [balance, setBalance] = useState(0);
  const [updatedbalance, setUpdatedbalance] = useState(0);

  const {
    reset,
    control,
    setValue,
    setError,
    watch,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    // resolver: yupResolver(schema)
  })

  const onSubmit = async (data: StatementData) => {
    if (!data.typeof_transactionid && !item.isupdated) {
      return toast.error("please select type");
    }
    if (update) {
      const param: updateStatementParams = {
        pagination: paginationModel,
        params: {
          ...data,
          trxDesp1: 'TRANSFER',
          date: date.toDate(),
          valueDate: valueDate.toDate(),
          id: item.id,
          va_accountid: data.va_accountid?.id,
          typeof_transactionid: data.typeof_transactionid?.value,
        },
        query
      }
      setLoading(true)
      const rdata = await update_masterstatement(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: createStatementParams = {
        params: {
          ...data,
          trxDesp1: 'TRANSFER',
          date: date ? date.toDate() : null,
          valueDate: valueDate ? valueDate.toDate() : null,
          va_accountid: data.va_accountid?.id,
          typeof_transactionid: data.typeof_transactionid?.value,
        },
        pagination: paginationModel,
        query
      }
      setLoading(true)
      const rdata = await create_masterstatement(param)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
      setLoading(false)
    }
    handleDialogToggle()
  }

  // const get_vawalletbalance = async () => {
  //   if (va_accountid && va_accountid.length) {
  //     const rdata = await getWalletbalance_byvaaccountid({ va_accountid })
  //     if (rdata.status) {
  //       setBalance(rdata.data)
  //     }
  //   }
  // }

  // useEffect(() => {
  //   setValue('runningBalance', Number(balance) + Number(updatedbalance))
  // }, [updatedbalance, balance])

  useEffect(() => {
    if (update && item) {
      setDate(dayjs(item.date))
      setValueDate(dayjs(item.valueDate))
      setValue('trxDesp2', item.trxDesp2)
      setValue('trxDesp1', item.trxDesp1)
      setValue('debit', item.debit)
      setValue('credit', item.credit)
      // setValue('runningBalance', item.runningBalance)
      setValue('typeof_transaction', item.typeof_transaction)
      setValue('transaction_reference', item.transaction_reference)
      setValue('customer_reference', item.customer_reference)
      setValue('customer_uetr', item.customer_uetr)
      setValue('remitting_party_name', item.remitting_party_name)
      setValue('remarks', item.remarks)
      setValue('va_accountid', item.va_accountid)
      setValue('processedstatus', item.processedstatus ? item.processedstatus : 'processing')
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      setDate(dayjs())
      setValueDate(dayjs())
      setValue('va_accountid', null)
    }
  }, [open])

  // useEffect(() => {
  //   get_vawalletbalance()
  // }, [va_accountid])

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
            {update ? 'Update' : 'Add New'} Statement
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
              {!item.isupdated ? (
                <>
                  <Stack gap={1} sx={{ mb: 4 }}>
                    <Typography fontSize={12}>Date</Typography>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{ textField: { size: 'small' } }}
                        format='DD-MMM-YYYY'
                        maxDate={dayjs()}
                        sx={{ width: '100%' }}
                        value={date}
                        onChange={newValue => newValue && setDate(newValue)}
                      />
                    </LocalizationProvider>
                  </Stack>
                  <Stack gap={1} sx={{ mb: 4 }}>
                    <Typography fontSize={12}>Value Date</Typography>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                      <DatePicker
                        slotProps={{ textField: { size: 'small' } }}
                        format='DD-MMM-YYYY'
                        maxDate={dayjs()}
                        sx={{ width: '100%' }}
                        value={valueDate}
                        onChange={newValue => newValue && setValueDate(newValue)}
                      />
                    </LocalizationProvider>
                  </Stack>

                  <Controller
                    name='remitting_party_name'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        label='remitting_party_name'
                        onChange={onChange}
                        placeholder='remitting_party_name'
                        error={Boolean(errors.remitting_party_name)}
                        {...(errors.remitting_party_name && { helperText: errors.remitting_party_name.message })}
                      />
                    )}
                  />
                  {/* <Controller
                name='va_accountid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='va_accountid'
                    onChange={onChange}
                    placeholder='va_accountid'
                    error={Boolean(errors.va_accountid)}
                    {...(errors.va_accountid && { helperText: errors.va_accountid.message })}
                  />
                )}
              /> */}
                  {/* <Controller
                name='va_accountid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Account Name'
                    onChange={onChange}
                    error={Boolean(errors.va_accountid)}
                    {...(errors.va_accountid && { helperText: errors.va_accountid.message })}
                  >
                    {bankAccounts.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.id}>
                        {item.name} {item.accountNumber}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />  */}
                  <Controller
                    name='va_accountid'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomAutocomplete
                        autoHighlight
                        sx={{ mb: 4 }}
                        options={bankAccounts}
                        value={value}
                        isOptionEqualToValue={(option: any, value: any) => option.id === value.id}
                        onChange={(e, data) => {
                          onChange(data);
                          setVa_accountid(data.id)
                        }}
                        ListboxComponent={List}
                        getOptionLabel={(option: any) => `${option.name} ${option.accountNumber}` || ''}
                        renderInput={params => (
                          <CustomTextField
                            {...params}
                            label='Select Account Name'
                            error={Boolean(errors['va_accountid'])}
                            {...(errors['va_accountid'] && {
                              helperText: errors['va_accountid']?.message
                            })}
                          />
                        )}
                        renderOption={(props, option: any) => (
                          <ListItem {...props} value={option} key={option.id}>
                            <ListItemText primary={`${option.name} ${option.accountNumber}`} />
                          </ListItem>
                        )}
                      />
                    )}
                  />
                  <Controller
                    name='typeof_transactionid'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomAutocomplete
                        autoHighlight
                        sx={{ mb: 4 }}
                        options={typeofTrxs}
                        value={value}
                        isOptionEqualToValue={(option: any, value: any) => option.value === value.value}
                        onChange={(e, data) => onChange(data)}
                        ListboxComponent={List}
                        getOptionLabel={(option: any) => `${option.label}` || ''}
                        renderInput={params => (
                          <CustomTextField
                            {...params}
                            label='Typeof Transaction'
                            error={Boolean(errors['typeof_transactionid'])}
                            {...(errors['typeof_transactionid'] && {
                              helperText: errors['typeof_transactionid']?.message
                            })}
                          />
                        )}
                        renderOption={(props, option: any) => (
                          <ListItem {...props} value={option} key={option.value}>
                            <ListItemText primary={`${option.label} `} />
                          </ListItem>
                        )}
                      />
                    )}
                  />

                  <Controller
                    name='debit'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        inputProps={{ min: "0", step: "0.01" }}
                        type='number'
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        label='Debit'
                        onChange={(e: any) => {
                          onChange(e);
                          setUpdatedbalance(e.target.value * -1)
                        }}
                        placeholder='e.x 2058.25'
                        error={Boolean(errors.debit)}
                        {...(errors.debit && { helperText: errors.debit.message })}
                      />
                    )}
                  />
                  <Controller
                    name='credit'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        inputProps={{ min: "0", step: "0.01" }}
                        type='number'
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        label='Credit'
                        onChange={(e: any) => {
                          onChange(e);
                          setUpdatedbalance(e.target.value)
                        }}
                        placeholder='e.x 5000.03'
                        error={Boolean(errors.credit)}
                        {...(errors.credit && { helperText: errors.credit.message })}
                      />
                    )}
                  />
                  {/* {!update ? (
                      <Controller
                        name='runningBalance'
                        control={control}
                        rules={{ required: true }}
                        render={({ field: { value, onChange } }) => (
                          <CustomTextField
                            type='number'
                            fullWidth
                            value={value}
                            disabled={update}
                            sx={{ mb: 4 }}
                            label='Running Balance'
                            onChange={onChange}
                            placeholder='e.x. 5000'
                            error={Boolean(errors.runningBalance)}
                            {...(errors.runningBalance && { helperText: errors.runningBalance.message })}
                          />
                        )}
                      />
                    ) :''} */}
                  <Controller
                    name='customer_reference'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        label='customer_reference'
                        onChange={onChange}
                        placeholder='customer_reference'
                        error={Boolean(errors.customer_reference)}
                        {...(errors.customer_reference && { helperText: errors.customer_reference.message })}
                      />
                    )}
                  />

                </>
              ) : ''}
              <Controller
                name='transaction_reference'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='transaction_reference'
                    onChange={onChange}
                    placeholder='transaction_reference'
                    error={Boolean(errors.transaction_reference)}
                    {...(errors.transaction_reference && { helperText: errors.transaction_reference.message })}
                  />
                )}
              />
              <Controller
                name='customer_uetr'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='customer_uetr'
                    onChange={onChange}
                    placeholder='customer_uetr'
                    error={Boolean(errors.customer_uetr)}
                    {...(errors.customer_uetr && { helperText: errors.customer_uetr.message })}
                  />
                )}
              />
              <Controller
                name='remarks'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='remarks'
                    onChange={onChange}
                    placeholder='remarks'
                    error={Boolean(errors.remarks)}
                    {...(errors.remarks && { helperText: errors.remarks.message })}
                  />
                )}
              />
              <Controller
                name='trxDesp2'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Transaction Description 2'
                    onChange={onChange}
                    placeholder='Transaction Description'
                    error={Boolean(errors.trxDesp2)}
                    {...(errors.trxDesp2 && { helperText: errors.trxDesp2.message })}
                  />
                )}
              />
              {update && !item.isupdated ? (
                <Controller
                  name='processedstatus'
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { value, onChange } }) => (
                    <CustomTextField
                      fullWidth
                      value={value}
                      select
                      sx={{ mb: 4 }}
                      label='Processed Status'
                      onChange={onChange}
                      placeholder='Processed Status'
                      error={Boolean(errors.processedstatus)}
                      {...(errors.processedstatus && { helperText: errors.processedstatus.message })}
                    >
                      {['processing', 'declined', 'reversed'].map((status: any, index: number) => (
                        <MenuItem key={index} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                  )}
                />
              ) : ''}

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained' disabled={(watch('credit') == 0 && watch('debit') == 0) || (watch('credit') > 0 && watch('debit') > 0)}>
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
