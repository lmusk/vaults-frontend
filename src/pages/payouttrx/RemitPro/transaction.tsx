// ** React Imports
import { ChangeEvent, SyntheticEvent, useEffect, useRef, useState } from 'react'
// ** MUI Imports
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import {
  DialogActions,
  MenuItem,
  Stack,
  useTheme,
  Box,
  Card,
  Grid,
  Button,
  Dialog,
  Typography,
  DialogTitle,
  DialogContent,
  Pagination,
  IconButton
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import CustomChip from 'src/@core/components/mui/chip'

import toast from 'react-hot-toast'

import { useLoading } from 'src/hooks/useAuth'

//indivaidualy external file.
import {
  addRemitPro,
  getRemitPros,
  getPSPnamesRemitPro,
  get_banks,
  get_sourceOfFunds,
  get_purposeOfFunds,
  getRemitPro_allsenders,
  getRemitPro_allrecipients,
  checking_RemitProStatus
} from 'src/_api/payouttrx'
import { payouttrxRowType_RemitPro, payouttrxRowType_RemitPro_ } from 'src/types/apps/payouttrxTypes'

import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from '../../kycmanager/uploadComponent/uploadcomponent'

interface StatusType {
  [key: string]: ThemeColor
}

const StausObj: StatusType = {
  PROCESSING: 'warning',
  PENDING: 'warning',
  FAILED: 'error',
  SUCCESS: 'success'
}

const SERVICE_TYPE = [
  {
    code: 'C2B',
    name: 'Payout to Business'
  },
  {
    code: 'C2C',
    name: 'Payout to Individual'
  }
]

const labels: any = {
  pspName: 'PSP Name',
  referenceId: 'Rererence ID',
  bankCode: 'Bank code',
  bankAccountNumber: 'Bank Account Number',
  remarks: 'Remarks',
  amount: 'Sending Amount',
  remittanceSenderId: 'Remittance Sender',
  remittanceRecipientId: 'Remittance Recipient',
  sourceOfFundId: 'Source of Fund',
  purposeOfFundId: 'Purpose of Fund'
}

interface CellType {
  row: payouttrxRowType_RemitPro_
}

const defaultValues: payouttrxRowType_RemitPro = {
  pspName: '',
  referenceId: '',
  bankCode: '',
  bankAccountNumber: '',
  remarks: '',
  amount: 0,
  remittanceSenderId: '',
  remittanceRecipientId: '',
  sourceOfFundId: '',
  purposeOfFundId: ''
}

interface CreditType {
  currency: string
  closingBalance: number
}

const PayoutTrxDigit9 = () => {
  // ** States
  const theme = useTheme()
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [open, setOpen] = useState<boolean>(false)

  const [curAndNameAll, setCurAndNameAll] = useState<any[]>([])
  const [bankdata, setBankdata] = useState<any[]>([])
  const [sourceOfFunds, setSourceOfFunds] = useState<any[]>([])
  const [purposeOfFunds, setPurposeOfFunds] = useState<any[]>([])
  const [allsenders, setAllsenders] = useState<any[]>([])
  const [allrecipients, setAllrecipients] = useState<any[]>([])

  const [selectedRow, setSelectedRow] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [curAndName, setCurAndName] = useState<any>({
    currencyType: '',
    names: '',
    index: ''
  })

  const [rowId, setRowId] = useState<string>('')
  const [digit9CodeType, setDigit9CodeType] = useState<any>(null)

  const [uploadingOpen, setUploadingOpen] = useState<boolean>(false)
  const [file, setFile] = useState<File[]>([])

  const val: any = Object.keys(defaultValues).reduce((pre: any, key: string) => {
    return {
      ...pre,
      [key]: yup.string().required()
    }
  }, {})
  const schema = yup.object().shape(val)

  const handleDialogToggle = () => {
    // Object.keys(defaultValues).forEach(key => setValue(key as keyof payouttrxDigitRowType, ''))
    setOpen(!open)
  }

  const handleRefreshTrx = async (previousData: any) => {
    setLoading(true)
    const rdata = await checking_RemitProStatus(previousData)
    setLoading(false)
    if (rdata.status) {
      toast.success(rdata.data.message)
      init()
    }
  }

  const handleChange = (event?: ChangeEvent<unknown>, value?: number) => {
    if ((value as number) - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: (value as number) - 1
        }
      })
    }
  }

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const onSubmit = async (data: payouttrxRowType_RemitPro) => {
    setLoading(true)
    let rdata
    if (rowId.length > 0) {
      data._id = rowId
      // rdata = await editDigit9Services(data)
    } else {
      let integrationType = curAndNameAll.find((pspListItem) => pspListItem.pspName === data.pspName)?.integartionType
      rdata = await addRemitPro({...data, integrationType})
    }
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully created.')
      init()
    } else {
      toast.error(rdata.data && rdata.data.message ? rdata.data.message : 'Error')
    }
    handleDialogToggle()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 250,
      sortable: false,
      field: 'actions',
      headerName: 'Check Payout Status',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleRefreshTrx(row)}>
            <Icon icon='tabler:refresh' />
          </IconButton>
        </Box>
      )
    },
    {
      flex: 0.2,
      field: 'trxId',
      minWidth: 200,
      headerName: 'Transaction ID',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            setSelectedRow(row)
            setIsModalOpen(true)
          }}
        >
          {row.trxId}
        </Typography>
      )
    },
    {
      flex: 0.2,
      field: 'updatedAt',
      minWidth: 200,
      headerName: 'Payout Status At',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.updatedAt}</Typography>
    },
    {
      flex: 0.2,
      field: 'pspName',
      minWidth: 200,
      headerName: 'PSP Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.pspName}</Typography>
    },
    {
      flex: 0.2,
      field: 'status',
      minWidth: 150,
      headerName: 'Status',
      renderCell: ({ row }: CellType) => (
        <CustomChip
          rounded
          skin='light'
          size='small'
          label={row.status}
          color={StausObj[row.status]}
          sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    {
      flex: 0.2,
      field: 'amount',
      minWidth: 200,
      headerName: 'Transaction Amount',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.amount}</Typography>
    },
    {
      flex: 0.2,
      field: 'trxTotalAmount',
      minWidth: 300,
      headerName: 'Transaction Total Amount',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.trxTotalAmount}</Typography>
    },
    {
      flex: 0.2,
      field: 'trxRates',
      minWidth: 200,
      headerName: 'Transaction Rates',
      renderCell: ({ row }: CellType) => <Box sx={{ display: 'flex', alignItems: 'center' }}>{row.trxRates}</Box>
    },
    {
      flex: 0.2,
      field: 'bankCode',
      minWidth: 200,
      headerName: 'Bank Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankCode}</Typography>
    },
    {
      flex: 0.2,
      field: 'bankAccountNumber',
      minWidth: 200,
      headerName: 'Bank AccountNumber',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.bankAccountNumber}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'request_ip',
      minWidth: 200,
      headerName: 'Request Ip',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.request_ip}</Typography>
    },
    {
      flex: 0.2,
      field: 'createdAt',
      minWidth: 200,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.createdAt?.split('T')[0]}</Typography>
      )
    }
  ]

  const initValues = async () => {
    setLoading(true)
    const pdata = await getPSPnamesRemitPro()
    const bankdata = await get_banks()
    const sourcedata = await get_sourceOfFunds()
    const purposedata = await get_purposeOfFunds()
    const senderdata = await getRemitPro_allsenders()
    const recipientdata = await getRemitPro_allrecipients()
    setLoading(false)

    if (pdata.status) {
      setCurAndNameAll(pdata.data)
    }
    if (bankdata.status) {
      setBankdata(bankdata.data)
    }
    if (sourcedata.status) {
      setSourceOfFunds(sourcedata.data)
    }
    if (purposedata.status) {
      setPurposeOfFunds(purposedata.data)
    }
    if (senderdata.status) {
      setAllsenders(senderdata.data)
    }
    if (recipientdata.status) {
      setAllrecipients(recipientdata.data)
    }
  }

  const init = async () => {
    setLoading(true)
    const rdata = await getRemitPros({ pagenation: paginationModel })
    setRowId('')

    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  useEffect(() => {
    initValues()
  }, [])
  useEffect(() => {
    init()
  }, [paginationModel])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h3' sx={{ mb: 1 }}>
                Payout TRX - RemitPro
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Button
                sx={{ mb: 2 }}
                variant='contained'
                onClick={() => {
                  handleDialogToggle()
                }}
              >
                Single Payout
              </Button>
              {/* <Button
                component='label'
                variant='outlined'
                tabIndex={-1}
                startIcon={<Icon icon='tabler:cloud-upload' />}
                onClick={() => setUploadingOpen(true)}
              >
                Batch Payout
              </Button>
              <Button sx={{ mb: 2 }} variant='contained' onClick={() => downloadTemplate()}>
                Download Bulk Upload Template
              </Button> */}
            </Box>
            <DataGrid
              autoHeight
              rows={data.data.map((row: payouttrxRowType_RemitPro, index) => ({ ...row, id: index }))}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Dialog
        open={open}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={() => setOpen(false)}
      >
        <DialogTitle id='alert-dialog-title'>Add Payout TRX</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name='pspName'
              control={control}
              rules={{ required: true }}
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
                  {curAndNameAll.map((em: any, index: number) => (
                    <MenuItem key={index} value={em.name} style={{ textTransform: 'capitalize' }}>
                      {em.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />

            <Controller
              name='remittanceSenderId'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  select
                  value={value}
                  sx={{ mb: 4 }}
                  label='Sender'
                  onChange={onChange}
                  placeholder='Sender'
                  error={Boolean(errors['remittanceSenderId'])}
                  {...(errors['remittanceSenderId'] && {
                    helperText: errors['remittanceSenderId']?.message
                  })}
                >
                  {allsenders.map((item: any, index: number) => (
                    <MenuItem value={item.senderId} key={index}>
                      <div>
                        Name: {item.firstName} {item.lastName}
                        <br />
                        Gender: {item.gender} <br />
                        Date Of Birth: {item.dateOfBirth}
                      </div>
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />

            <Controller
              name='remittanceRecipientId'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  select
                  value={value}
                  sx={{ mb: 4 }}
                  label='Recipient'
                  onChange={onChange}
                  placeholder='Recipient'
                  error={Boolean(errors['remittanceRecipientId'])}
                  {...(errors['remittanceRecipientId'] && {
                    helperText: errors['remittanceRecipientId']?.message
                  })}
                >
                  {allrecipients.map((item: any, index: number) => (
                    <MenuItem value={item.recipientId} key={index}>
                      <div>
                        Name: {item.firstName} {item.lastName}
                      </div>
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />

            {Object.keys(defaultValues).map(
              (key: string) =>
                key !== 'pspName' &&
                key !== 'remittanceRecipientId' &&
                key !== 'remittanceSenderId' && (
                  <Controller
                    key={key}
                    name={key as keyof payouttrxRowType_RemitPro}
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        select={
                          key != 'referenceId' && key != 'bankAccountNumber' && key != 'remarks' && key != 'amount'
                        }
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        type={key === 'amount' ? 'number' : 'text'}
                        label={labels[key as keyof payouttrxRowType_RemitPro]}
                        onChange={onChange}
                        placeholder={labels[key as keyof payouttrxRowType_RemitPro]}
                        error={Boolean(errors[key as keyof payouttrxRowType_RemitPro])}
                        {...(errors[key as keyof payouttrxRowType_RemitPro] && {
                          helperText: errors[key as keyof payouttrxRowType_RemitPro]?.message
                        })}
                      >
                        {key == 'bankCode' &&
                          bankdata.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.bankCode} style={{ textTransform: 'capitalize' }}>
                              {em.bankName}
                            </MenuItem>
                          ))}
                        {key == 'sourceOfFundId' &&
                          sourceOfFunds.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'purposeOfFundId' &&
                          purposeOfFunds?.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.id} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                      </CustomTextField>
                    )}
                  />
                )
            )}

            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Add Remittance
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
        </DialogContent>
      </Dialog>
      <Dialog
        open={uploadingOpen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setUploadingOpen(false)
          }
        }}
        maxWidth='md'
        fullWidth
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <Grid container spacing={5}>
            <Grid rowGap={6} rowSpacing={6} item xs={12} md={6}>
              <Grid mb={10} item xs={12} md={12}>
                <CustomTextField
                  fullWidth
                  name='name'
                  label='PSP Name'
                  select
                  value={curAndName.index}
                  onChange={(e: any) => {
                    setCurAndName({
                      currencyType: curAndNameAll[e.target.value].currencyType,
                      name: curAndNameAll[e.target.value].name,
                      index: e.target.value
                    })
                  }}
                >
                  {curAndNameAll.map((item: any, index: number) => (
                    <MenuItem key={index} value={index}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item xs={12} md={12}>
                <CustomTextField
                  disabled
                  value={curAndName.index}
                  fullWidth
                  name='currencyType'
                  label='Currency Type'
                  select
                >
                  {curAndNameAll.map((item: any, index: number) => (
                    <MenuItem key={index} value={index}>
                      {item.currencyType}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              {curAndName.currencyType === 'INR' && curAndName.name === 'Pay5' && (
                <FileUploaderRestrictions
                  setFiles={setFile}
                  files={file}
                  accept={{
                    'application/msword': ['.xlsx', '.xls', '.csv']
                  }}
                  extentions='*.doc, *.docx, *.pdf'
                />
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={() => setUploadingOpen(false)}>
            Disagree
          </Button>
          <Button color='success'>Upload</Button>
        </DialogActions>
      </Dialog>
      <Dialog open={isModalOpen} fullWidth maxWidth='md' onClose={() => setIsModalOpen(false)}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Detail
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ mb: 5 }}>
          {selectedRow && (
            <Stack gap={3} sx={{ mt: 2 }}>
              <Grid container>
                <Grid item xs={4}>
                  Transaction ID
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.trxId}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Transaction Number
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.trxNumber}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  MTCN
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.mtcn}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Payout Status At
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.updatedAt?.split('.')[0]}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  PSP Name
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.pspName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Status
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.status}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Sender
                </Grid>
                <Grid item xs={8}>
                  {selectedRow?.remittanceSenderId[0].firstName} {selectedRow?.remittanceSenderId[0].lastName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Recipient
                </Grid>
                <Grid item xs={8}>
                  {selectedRow?.remittanceRecipientId[0].firstName} {selectedRow?.remittanceRecipientId[0].lastName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Sending Amount
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.amount}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Total Transaction Amount
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.trxTotalAmount}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Transaction Rates
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.trxRates}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Code
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankCode}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Account Number
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankAccountNumber}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Request Ip
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.request_ip}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Created At
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.createdAt?.split('.')[0]}
                </Grid>
              </Grid>
              {/* Add more fields here if needed */}
            </Stack>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

export default PayoutTrxDigit9
