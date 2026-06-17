import { ChangeEvent, useContext, useEffect, useState } from 'react'

import { Typography, DialogTitle, DialogContent, Dialog, Button, Box, MenuItem, Stack, FormLabel } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'
import { create_vaults_va, get_accountNumber, update_vaults_va, validate_accountNumber } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'

import { createVAccountParams_va, updateVAccountParams_va } from 'src/_api/vaults_va/type'
import { AccountBalanceReconciliationStatusList, generateTypeLIST, getSelectValue, GroupType, ObjectGroupType, VATYPELIST } from 'src/configs'

interface VAccountData {
  accountNumber: string
  name: string
  currency: any
  customerType: string
  groupType: string
  bankBalance: number | null
  AccountBalanceReconciliationStatus: string
  VATYPE: string
  bankpd_id: any
  org_userid: any
}

const schema = yup.object().shape({
  accountNumber: yup
    .string()
    .optional(),
  // .min(8, 'Minimum Length should be greater than or equal to 8 digits')
  // .max(12, 'Maximum Length should be less than 10 digits'),
  name: yup
    .string()
    .required('Account Holder Name is required')
    // .matches(/^[A-Za-z' -]+$/, 'Only letters, hyphens, apostrophes, and spaces are allowed')
    .min(1, 'Minimum Length should be greater than or equal to 1 characters')
    .max(100, 'Maximum Length should be less than 100 characters'),
  currency: yup.string().required('Currency is required'),
  bankBalance: yup.string().required('Bank Balance is required'),
  org_userid: yup.string().optional(),
  bankpd_id: yup.string().optional(),
  VATYPE: yup.string().optional()
})

const defaultValues = {
  accountNumber: '',
  name: '',
  customerType: '',
  groupType: '',
  currency: {},
  bankBalance: null,
  AccountBalanceReconciliationStatus: '',
  org_userid: '',
  bankpd_id: '',
  VATYPE: '',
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
  const [generateType, setGenerateType] = useState<string>('Auto')

  const [CustomerTypes, setCustomerTypes] = useState<[]>([])
  const [customerType, setCustomerType] = useState<string>('')
  const [bankProvider, setBankProvider] = useState<string>('')
  const [accountNumber, setAccountNumber] = useState<string>('')
  const [helperText, setHelperText] = useState<string>('Please Enter Valid Account Number.')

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
          currency: getSelectValue(query.currency),
          orgid: getSelectValue(query.orgid)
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
          AccountBalanceReconciliationStatus,
          remittance_apikey: generateRandomString(20),
          remittance_secretkey: generateRandomString(50)
        },
        pagination: paginationModel,
        query: {
          ...query,
          customerType: getSelectValue(query.customerType),
          AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
          VATYPE: getSelectValue(query.VATYPE),
          currency: getSelectValue(query.currency),
          orgid: getSelectValue(query.orgid)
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
  const generateRandomString = (length: number) => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:'\",.<>/?";
    let randomString = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      randomString += charset[randomIndex];
    }

    return randomString;
  }

  const getMinvalue = (number: number) => {
    return Number("1" + "0".repeat(number - 1)) + 1
  }

  const getMaxValue = (number: number) => {
    return Number("1" + "0".repeat(number)) - 1
  }

  const getNumber = async (item: any) => {
    if (item) {
      setLoading(true)
      const rdata = await get_accountNumber({ min: getMinvalue(item.subfix), max: getMaxValue(item.subfix), prefix: item.prefix })
      setLoading(false)
      if (rdata.status) {
        setValue('accountNumber', rdata.data)
        setAccountNumber(rdata.data)
      }
    }
  }

  const Validate = async (accountNumber: string) => {
    setLoading(true)
    const rdata = await validate_accountNumber({ accountnumber: accountNumber })
    setLoading(false)
    if (rdata.status) {
      if (rdata.data) {
        setHelperText("")
        setValue('accountNumber', accountNumber)
        // setAccountNumber(rdata.data.accountnumber)
      } else {
        setHelperText("Invalid Account Number.")
      }
    } else {
      setHelperText("Invalid Account Number.")
      // setValue('accountNumber', '')
    }
  }

  // useEffect(() => {
  //   if (bankProvider && generateType === "Auto") {
  //     const item = VABankPDList.find((item: any) => item.id === bankProvider)
  //     getNumber(item)
  //   } else {
  //     setValue('accountNumber', '')
  //   }
  // }, [bankProvider, generateType])


  useEffect(() => {
    if (!update && accountNumber && generateType == "Manual" && bankProvider) {
      const item = VABankPDList.find((item: any) => item.id === bankProvider)
      const min = 0
      const max = getMaxValue(item.subfix)
      if (Number(accountNumber) > min && Number(accountNumber) < max) {
        Validate(item.prefix + accountNumber)
      } else {
        setHelperText("Invalid Account Number.")
      }
    }
  }, [accountNumber, generateType, bankProvider, update])

  useEffect(() => {
    if (update && item) {
      setValue('name', item.name)
      setValue('currency', item.currency_id)
      // setValue('bankBalance', item?.bankBalance)
      setValue('VATYPE', item.VATYPE)
      setValue('bankpd_id', item.bankpd_id)
      setValue('org_userid', item.org_userid)
      setValue('accountNumber', item.accountNumber)
      setCustomerType(item.customerType)
      setGroupType(item.groupType)
      setCustomerTypes(item.groupType ? ObjectGroupType[item.groupType] : [])
      setAccountBalanceReconciliationStatus(item.AccountBalanceReconciliationStatus)
      setBankProvider(item.bankpd_id ? item.bankpd_id : "")
      setAccountNumber(item.accountNumber)
      setGenerateType("Auto")
    }
  }, [update, item])

  useEffect(() => {
    if (open && !update) {
      setValue('accountNumber', '')
      setValue('name', '')
      setValue('VATYPE', VATYPELIST[1])
      setValue('bankpd_id', '')
      setValue('org_userid', '')
      setValue('currency', '')
      setValue('bankBalance', null)
      setCustomerType('')
      setGroupType('')
    }
  }, [open])
  useEffect(() => {
    setValue('accountNumber', "")
    setAccountNumber("")
  },[generateType])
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
            {update ? 'Update' : 'Add New'} Customer Account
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
                        {item.provider_nickname}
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
                    sx={{ mb: 4 }}
                    label='Select VATYPE'
                    onChange={onChange}
                    disabled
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
              {
                !update ?
                  <Stack display={"flex"} flexDirection={"row"} alignItems={"center"} gap={1}>
                    <CustomTextField
                      select
                      fullWidth
                      value={generateType}
                      sx={{ mb: 4 }}
                      label='Account Generation Type'
                      onChange={e => setGenerateType(e.target.value)}
                    >
                      {generateTypeLIST.map((item: any, index: number) => (
                        <MenuItem key={index} value={item}>
                          {item}
                        </MenuItem>
                      ))}
                    </CustomTextField>
                    <Button disabled={generateType === "Manual"} size='small' color='success' onClick={() => {
                      const item = VABankPDList.find((item: any) => item.id === bankProvider)
                      getNumber(item)
                    }}   >
                      Generate
                    </Button>
                  </Stack> : ""
              }

              <Stack>
                <FormLabel>
                  Account Number
                </FormLabel>
                <Box display={"flex"} flexDirection={"row"} gap={1} alignItems={"center"}>
                  {
                    generateType === "Manual" && bankProvider.length ?
                      <>
                        <Typography variant='h6' sx={{ mb: 4 }}>
                          {
                            bankProvider ? VABankPDList.find((item: any) => item.id === bankProvider).prefix : ""
                          }
                        </Typography>
                        {/* <Controller
                          name='accountNumber'
                          control={control}
                          rules={{ required: true, min: getMinvalue(VABankPDList.find((item: any) => item.id === bankProvider).subfix), max: getMaxValue(VABankPDList.find((item: any) => item.id === bankProvider).subfix) }}
                          render={({ field: { value, onChange } }) => (
                           
                          )}
                        /> */}
                        <CustomTextField
                          fullWidth
                          value={accountNumber}
                          type='number'
                          sx={{ mb: 4 }}
                          onChange={(e) => {
                            // onChange(e);
                            setAccountNumber(e.target.value)
                          }}
                          color={helperText.length ? "error" : "success"}
                          placeholder={getMinvalue(VABankPDList.find((item: any) => item.id === bankProvider).subfix).toString()}
                          error={!!helperText.length}
                          helperText={helperText}
                        />
                      </> :
                      <>
                        <Controller
                          name='accountNumber'
                          control={control}
                          rules={{ required: true }}
                          render={({ field: { value, onChange } }) => (
                            <CustomTextField
                              fullWidth
                              value={value}
                              sx={{ mb: 4 }}
                              type='number'
                              onChange={onChange}
                              placeholder=''
                              error={Boolean(errors.accountNumber)}
                              {...(errors.accountNumber && { helperText: errors.accountNumber.message })}
                            />
                          )}
                        />
                      </>
                  }
                </Box>
              </Stack>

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
              {/* <CustomTextField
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
              </CustomTextField> */}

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
