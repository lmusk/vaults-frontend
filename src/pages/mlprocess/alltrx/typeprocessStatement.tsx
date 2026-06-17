import { useContext, useEffect, useState } from 'react'
import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem, List, ListItem, ListItemText } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'
// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { LoadingContext } from 'src/context/LoadingContext'
import { process_masterstatement } from 'src/_api'
import toast from 'react-hot-toast'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { getBillingType, getBillingType1 } from 'src/configs'

interface StatementData {
  billing_id: string
  typeof_transactionid: any
  va_accountid: any;
  credit: Number;
  debit: Number;
  runningBalance: Number;
  remitting_party_name: string;
  type: string
}

const schema = yup.object().shape({
  billing_id: yup.string().required('Billing Scheme is required'),
  // typeof_transactionid: yup.string().required('type of transactionid is required'),
})

const defaultValues = {
  billing_id: '',
  typeof_transactionid: null,
  credit: 0,
  debit: 0,
  runningBalance: 0,
  va_accountid: null,
  remitting_party_name: '',
  type: ""
}

const CreateStatement = ({
  getData,
  item,
  handleDialogToggle,
  open,
  billingorglist,
  typeofTrxs,
  bankAccounts
}: any) => {

  const { setLoading } = useContext(LoadingContext)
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
  const [processType, setProcessType] = useState<string>('')
  const [billingValue, setBillingValue] = useState<any>({
    float: 0,
    fixed: 0
  })

  const [BillingItem, setBillingItem] = useState<any>(null)

  const onSubmit = async (data: StatementData, event: any) => {
    const clickedButtonClassName: string = event.nativeEvent.submitter.className;
    let nocommission = false
    if (clickedButtonClassName.includes("withoutcommission")) {
      nocommission = true
    }
    setLoading(true)
    const rdata = await process_masterstatement({
      billing_id: data.billing_id,
      master_id: item.id,
      nocommission,
      feetype: data.type,
      float: billingValue.float,
      fixed: billingValue.fixed,
      // addfeetype: AddValue && AddValue[data.type] ? AddValue[data.type].type : "",
      // addvalue: AddValue && AddValue[data.type] ? AddValue[data.type].value : ""
    })
    setLoading(false)
    if (rdata.status) {
      toast.success("Successfully")
      getData()
    } else {
      toast.error("Failed")
    }
    handleDialogToggle()
  }

  useEffect(() => {
    if (item && item.typeof_transactionid) {
      setValue('va_accountid', item.va_accountid)
      setValue('debit', item.debit)
      setValue('credit', item.credit)
      setValue('runningBalance', item.runningBalance)
      setValue('remitting_party_name', item.remitting_party_name)
      setValue('typeof_transactionid', { label: item.typeof_transactionid.typeoftransaction, value: item.typeof_transactionid._id } as any)
    }
  }, [item])

  useEffect(() => {
    if (billingorglist && billingorglist.length) {
      const type = getBillingType1(item.typeof_transactionid?.typeoftransaction, item.va_accountid?.VATYPE)
      setBillingItem(billingorglist[0]);
      setValue('billing_id', item.organization?.billing_id)
      setValue('type', type)
      setProcessType(type)
    }
  }, [billingorglist, item])

  useEffect(() => {
    if (!processType) return
    setBillingValue({ ...billingValue, float: BillingItem[processType.split(',')[0].trim()], fixed: BillingItem[processType.split(',')[1].trim()] })
  }, [processType])

  return (
    <>
      <Dialog fullWidth maxWidth='sm' onClose={() => { handleDialogToggle(), setProcessType('') }} open={open}>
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
            <form onSubmit={handleSubmit(onSubmit)} style={{ width: "100%" }}>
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
                    disabled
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
                name='billing_id'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Billing Scheme'
                    onChange={(e) => {
                      onChange(e);
                      setBillingItem(billingorglist.find((item: any) => item._id === e.target.value) || null);
                    }}
                    error={Boolean(errors.billing_id)}
                    {...(errors.billing_id && { helperText: errors.billing_id.message })}
                  >
                    {billingorglist.map((item: any, index: number) => (
                      <MenuItem key={index} value={item._id}>
                        {item.name} {item.own_Inward_float}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <Controller
                name='type'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => {
                  return (
                    <CustomTextField
                      select
                      fullWidth
                      value={value}
                      sx={{ mb: 4 }}
                      label='Select Type'
                      onChange={(e) => {
                        setProcessType(e.target.value)
                        onChange(e);
                      }}
                      error={Boolean(errors.type)}
                      {...(errors.type && { helperText: errors.type.message })}
                    >
                      {/* <MenuItem key={"no_charges"} value={"no_charges"}>
                      {"no_charges"} 0
                    </MenuItem> */}
                      {BillingItem && Object.keys(BillingItem).map((item_: any, index: number) => {
                        if (item_ != "_id" &&
                          item_ != "name" &&
                          item_ != "id" &&
                          item_ != "created_userid" &&
                          item_ != "createdAt" &&
                          item_ != "updatedAt" &&
                          item_ != "bank_charges" &&
                          item_ != "currency" &&
                          item_ != "account_mmg" &&
                          item_ != "account_modification" &&
                          item_ != "account_opening_cost" &&
                          item_ != "min_account_balance" &&
                          item_ != "min_deposit" &&
                          item_ != "usdt_deposit" &&
                          item_ != "own_inward_fixed" &&
                          item_ != "own_outward_fixed" &&
                          item_ != "Customer_inward_fixed" &&
                          item_ != "Customer_outward_fixed" &&
                          item_ != "External_inward_fixed" &&
                          item_ != "External_outward_fixed" &&
                          item_ != "Payee_inward_fixed" &&
                          item_ != "no_charges" &&
                          item_ != "Payee_outward_fixed" &&
                          item_ != "usdt_withdraw"
                        ) {
                          return <MenuItem key={index} value={item_ + ',' + item_.split("float").join("fixed")}>
                            {item_} {BillingItem[item_]} ,&nbsp;
                            {item_.split("float").join("fixed")} {BillingItem[item_.split("float").join("fixed")]}
                          </MenuItem>
                        } else {
                          return null
                        }

                      })}
                    </CustomTextField>
                  )
                }}
              />
              {processType ? (
                <>
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={billingValue.float}
                    sx={{ mb: 4 }}
                    label={processType && processType.split(',')[0].trim()}
                    onChange={(e) => setBillingValue({ ...billingValue, float: e.target.value })}
                  />
                  <CustomTextField
                    type='number'
                    fullWidth
                    value={billingValue.fixed}
                    sx={{ mb: 4 }}
                    label={processType && processType.split(',')[1].trim()}
                    onChange={(e) => setBillingValue({ ...billingValue, fixed: e.target.value })}
                  />
                </>
              ) : ''}
              <Controller
                name='va_accountid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    disabled
                    options={bankAccounts}
                    value={value}
                    isOptionEqualToValue={(option: any, value: any) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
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
                name='remitting_party_name'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    disabled
                    sx={{ mb: 4 }}
                    label='remitting_party_name'
                    onChange={onChange}
                    placeholder='remitting_party_name'
                    error={Boolean(errors.remitting_party_name)}
                    {...(errors.remitting_party_name && { helperText: errors.remitting_party_name.message })}
                  />
                )}
              />

              <Controller
                name='debit'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    fullWidth
                    disabled
                    value={value}
                    sx={{ mb: 4 }}
                    label='Debit'
                    onChange={onChange}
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
                    type='number'
                    disabled
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Credit'
                    onChange={onChange}
                    placeholder='e.x 5000.03'
                    error={Boolean(errors.credit)}
                    {...(errors.credit && { helperText: errors.credit.message })}
                  />
                )}
              />
              {/* <Controller
                name='runningBalance'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    type='number'
                    disabled
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Running Balance'
                    onChange={onChange}
                    placeholder='e.x. 5000'
                    error={Boolean(errors.runningBalance)}
                    {...(errors.runningBalance && { helperText: errors.runningBalance.message })}
                  />
                )}
              /> */}
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' className='process' variant='contained' >
                  {/* disabled={Number(item.runningBalance) <= 0} */}
                  {'Process'}
                </Button>
                <Button type='submit' className='withoutcommission' variant='contained' >
                  {'Process without commission'}
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='error'
                  onClick={() => {
                    handleDialogToggle()
                    reset()
                    setProcessType('')
                  }}
                >
                  Ignore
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
