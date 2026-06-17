// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useEffect, useRef, useState } from 'react'
// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import {
  ButtonGroup,
  ClickAwayListener,
  DialogActions,
  duration,
  Grow,
  IconButton,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Stack
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { useTheme } from '@mui/material'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import {
  get_allcurrency,
  get_blacklist,
  get_transferLimit,
  get_whitelist,
  getAllServices,
  getAvailableDownload
} from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'
import { useAuth } from 'src/hooks/useAuth'
//indivaidualy external file.
import {
  getServices,
  addServices,
  editServices,
  exportServices,
  getMerchant,
  importServices,
  exportdownloadTemplate,
  checkingStatus,
  getPSPnames,
  checkBalance_a,
  checkBalance_icep
} from 'src/_api/payouttrx'
import { payouttrxRowType, payouttrxRowType_ } from 'src/types/apps/payouttrxTypes'
import { apidomain, payouttrx, transferTypes } from 'src/configs'
import CustomChip from 'src/@core/components/mui/chip'
import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from '../../kycmanager/uploadComponent/uploadcomponent'
import * as XLSX from 'xlsx'

// ** Third Party Imports
import format from 'date-fns/format'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import Form_elements from './Form_elements'

interface StatusType {
  [key: string]: ThemeColor
}

interface PickerProps {
  label?: string
  end: Date | null
  start: Date | null
}

const StausObj: StatusType = {
  PROCESSING: 'warning',
  FAILED: 'error',
  SUCCESS: 'success'
}

const labels: payouttrxRowType = {
  merchantClientID: 'Merchant Client ID',
  currency: 'Currency',
  pspName: 'PSP Name',
  pspTransferType: 'PSP Transfer Type',
  amountTransferred: 'Amount Transferred',
  transferType: 'Transfer Type',
  bankAccountHolderName: 'Bank Account Holder Name',
  bankAccountNumber: 'Bank Account Number',
  bankIFSCCode: 'Bank IFSC Code',
  bankBankName: 'Bank Bank Name',
  bankBranchName: 'Bank Branch Name',
  remittance_code: 'Remittance Code'
}

interface CellType {
  row: payouttrxRowType_
}

const CustomInput = forwardRef((props: PickerProps, ref) => {
  if (!props.start) return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} />
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`
  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const PayoutTrx = () => {
  const { user } = useAuth()
  // ** States
  const theme = useTheme()
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [open, setOpen] = useState<boolean>(false)

  const [icepCredit, setICEPCredit] = useState<number>(0)
  const [creditICEPTime, setCreditICEPtime] = useState<any>(null)

  const [transferLimit, setTransferLimit] = useState<any>({})

  const headerLabel: any = {
    checkedAt: 'Payout Status At',
    remittanceDateTime: 'Remittance DateTime',
    createdAt: 'Created At',
    currency: 'Currency',
    pspName: 'PSP Name',
    pspTransferType: 'PSP Transfer Type',
    merchantClientID: 'Merchant Client ID',
    balance: 'Available Balance for Payout'
  }
  const [query, setQuery] = useState<any>({
    checkedAt: { start: null, end: null },
    remittanceDateTime: { start: null, end: null },
    createdAt: { start: null, end: null },
    currency: '',
    pspName: '',
    pspTransferType: '',
    merchantClientID: '',
    balance: ''
  })
  const [isAllFilter, setIsAllFilter] = useState<boolean>(false)

  const [curAndNameAll, setCurAndNameAll] = useState<any[]>([])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRow, setSelectedRow] = useState<any>(null)

  const [curAndName, setCurAndName] = useState<any>({
    currencyType: '',
    pspName: ''
  })

  const [rowId, setRowId] = useState<string>('')
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [pspList, setPspList] = useState<any[]>([])
  const [selectedCurrency, setSelectedCurrency] = useState<any>({})
  const [selectedPspName, setSelectedPspName] = useState<string>('')
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const [merchantId, setMerchant] = useState<string[]>([])
  const [uploadingOpen, setUploadingOpen] = useState<boolean>(false)
  const [file, setFile] = useState<File[]>([])

  const [defaultValues, setDefaultValues] = useState<payouttrxRowType>({
    currency: '',
    pspName: '',
    pspTransferType: '',
    merchantClientID: '',
    amountTransferred: '',
    transferType: '',
    bankAccountHolderName: '',
    bankAccountNumber: '',
    bankIFSCCode: '',
    bankBankName: '',
    bankBranchName: '',
    remittance_code: ''
  })

  const toUTC = (date: Date) => {
    return new Date(
      Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
        date.getSeconds()
      )
    )
  }

  const createSchema = (transferLimit: any) =>
    yup.object().shape({
      pspName: yup.string().required(),
      // amountTransferred: yup.number().required(),
      amountTransferred: yup
        .number()
        .required('Amount is required')
        .transform((value, originalValue) => {
          return originalValue === '' ? null : value
        })
        .min(transferLimit?.minLimit, `Amount value is greater than or equal to ${transferLimit?.minLimit}`)
        .max(transferLimit?.maxLimit, `Amount value is less than or equal to ${transferLimit?.maxLimit}`),

      transferType: yup.string().required(),
      bankAccountHolderName: yup.string().required(),
      bankAccountNumber: yup.string().required(),
      bankIFSCCode: yup.string().required(),
      bankBankName: yup.string().required(),
      bankBranchName: yup.string().required(),
      remittance_code: yup.string().required()
    })

  const [schema, setSchema] = useState(createSchema({ minLimit: 0, maxLimit: Infinity }))

  const CustomToast = ({ t, message }: any) => {
    const handleChange = () => {
      toast.dismiss(t.id)
    }
    return (
      <Stack gap={3}>
        <Typography fontSize={18} marginTop={3}>⚠ WARNING </Typography>
        <Typography color='red' fontSize={16} fontWeight='bold'>{message}</Typography>
        <Typography textAlign='right'>
          <Button sx={{ mb: 2 }} variant='outlined' onClick={() => handleChange()}>
            Cancel
          </Button>
        </Typography>
      </Stack>
    )
  }

  //manage query
  const resetSearch = async () => {
    setQuery({
      checkedAt: { start: null, end: null },
      remittanceDateTime: { start: null, end: null },
      createdAt: { start: null, end: null },
      currency: '',
      pspName: '',
      pspTransferType: '',
      merchantClientID: '',
      balance: ''
    })
    setLoading(true)
    const rdata = await getServices({
      pagenation: paginationModel,
      query: {
        checkedAt: { start: null, end: null },
        remittanceDateTime: { start: null, end: null },
        createdAt: { start: null, end: null },
        currency: '',
        pspName: '',
        pspTransferType: '',
        merchantClientID: '',
        balance: ''
      }
    })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }
  const getData = async () => {
    setLoading(true)
    const rdata = await getServices({ pagenation: paginationModel, query })
    setData(rdata.data)
    setRowId('')
    setLoading(false)
  }
  const queryInputHandler = (e: any) => setQuery({ ...query, [e.target.name]: e.target.value })
  const handleDateRangeChange = (dates: any, keyName: string) => {
    const [start, end] = dates
    setQuery({
      ...query,
      [keyName]: {
        start: start ? toUTC(start) : null,
        end: end ? toUTC(end) : null
      }
    })
  }

  const handleCurrencyChange = async (temp: string) => {
    const currencyObject = currencyList.filter(item => item.value == temp)[0]
    setSelectedCurrency(currencyObject)
  }

  const checkStatus = (merchantID: any, mRfNum: any, additionalData: any) => {
    setLoading(true)
    checkingStatus(merchantID, mRfNum, additionalData).then(result => {
      if (result.status) init()
      else toast.error(result.message)
      setLoading(false)
    })
  }

  const handleCheckBalance_ice = async () => {
    setLoading(true)
    const rdata = await checkBalance_icep()
    setLoading(false)
    if (rdata.status) {
      toast.success(rdata.data.message)
      setICEPCredit(rdata.data?.amount)
      const date = new Date()

      setCreditICEPtime(date.toLocaleString())
    }
  }

  const handleImport = (e: any) => {
    setLoading(true)
    const excelFile: any = file.length > 0 ? file[0] : null

    if (excelFile) {
      const promise = new Promise((resolve, reject) => {
        const fileReader = new FileReader()
        fileReader.readAsArrayBuffer(excelFile)
        fileReader.onload = e => {
          const bufferArray = e.target?.result
          const wb = XLSX.read(bufferArray, {
            type: 'buffer'
          })
          const wsname = wb.SheetNames[0]
          const ws = wb.Sheets[wsname]

          const sheetData: (string | number | null)[][] = XLSX.utils.sheet_to_json(ws, { header: 1 }) // Define as array of arrays
          const tableHeader: string[] = [
            'merchantClientID',
            'bankAccountHolderName',
            'bankBankName',
            'bankAccountNumber',
            'bankBranchName',
            'bankIFSCCode',
            'amountTransferred',
            'merchantRefNumber'
          ]
          const tableBody = sheetData.slice(1, sheetData.length) // remove first 5 lines and 2 lines of excel data for only table data

          const tableData = tableBody.map(row => {
            const rowData: { [key: string]: string | number | null } = {}
            tableHeader.map((field, index) => {
              rowData[field] = row[index] || null // Map the row values to the header fields
            })
            return rowData
          })
          resolve([tableData, excelFile.name])
        }
        fileReader.onerror = error => {
          reject(error)
        }
      })
      promise.then(async (d: any) => {
        setUploadingOpen(false)
        setLoading(true)
        const rdata = await importServices({ params: d[0], pagination: paginationModel, filename: d[1] })
        setLoading(false)
        if (rdata.status) {
          toast.success('successfully imported.')
          setData(rdata.data)
        } else {
          toast.error(rdata.data.message)
        }
      })
    }
    setLoading(false)
  }

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await exportServices(options[index])
    setLoading(false)
    if (rdata.status) {
      let a = window.document.createElement('a')
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.href = `${apidomain}/${rdata.data}`
      let e: any = window.document.createEvent('MouseEvents')
      e.initMouseEvent('click', true, true)
      a.dispatchEvent(e)
    }
  }
  const downloadTemplate = async () => {
    setLoading(true)
    const rdata = await exportdownloadTemplate()
    setLoading(false)
    if (rdata.status) {
      let a = window.document.createElement('a')
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.href = `${apidomain}/${rdata.data}`
      let e: any = window.document.createEvent('MouseEvents')
      e.initMouseEvent('click', true, true)
      a.dispatchEvent(e)
    }
  }

  const handleToggle = () => setExportOpen(prevOpen => !prevOpen)

  const handleDialogToggle = () => {
    // Object.keys(defaultValues).forEach(key => setValue(key as keyof payouttrxRowType, ''))
    setValue('currency', currencyList.find(item => item.label === 'INR')?.value)
    setOpen(!open)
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
    getValues,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const onSubmit = async (data: payouttrxRowType) => {
    let rdata: any = {}
    setLoading(true)
    let integrationType = pspList.find(pspListItem => pspListItem.pspName === data.pspName)?.integrationType
    if (rowId.length > 0) {
      data._id = rowId
      rdata = await editServices(data)
    } else {
      rdata = await addServices({ ...data, integrationType })
    }

    setLoading(false)
    if (rdata.status) {
      toast.success('successfully created.')
      init()
      handleDialogToggle()
      reset()
    } else {

      toast(t => <CustomToast t={t} message={rdata?.data?.message} />, {
        duration: Infinity, // Disable auto-hide
        position: 'top-center',
        style: {
          maxWidth: '400px',
          border:  `1px solid ${theme.palette.primary.main}`
        }
      })
      // }
      // init()
    }
    handleDialogToggle()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'pspName',
      minWidth: 200,
      headerName: 'PSP Name',
      renderCell: ({ row }: CellType) => (
        <Typography
          onClick={() => {
            setSelectedRow(row)
            setIsModalOpen(true)
          }}
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
        >
          {row.pspName}
        </Typography>
      )
    },
    {
      flex: 0.2,
      field: 'pspTransferType',
      minWidth: 200,
      headerName: 'Mode',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.pspTransferType}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 250,
      sortable: false,
      field: 'actions',
      headerName: 'Check Payout Status',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            onClick={() =>
              checkStatus(row.merchantClientID, row.merchantRefNumber, {
                pspName: row.pspName,
                transactionId: row.transactionID,
                status: row.status,
                statusCheckedAt: row.checkedAt
              })
            }
          >
            <Icon icon='tabler:refresh' />
          </IconButton>
        </Box>
      )
    },
    {
      flex: 0.2,
      field: 'itessm4',
      minWidth: 300,
      headerName: 'Payout Status At',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>{row.checkedAt?.split('.')[0] ?? ''}</Box>
      )
    },
    {
      flex: 0.2,
      field: 'transactionID',
      minWidth: 300,
      headerName: 'Transaction ID',
      renderCell: ({ row }: CellType) => (
        <Typography
          onClick={() => {
            setSelectedRow(row)
            setIsModalOpen(true)
          }}
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
        >
          {row.transactionID}
        </Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item',
      minWidth: 300,
      headerName: 'Merchant Client ID',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.merchantClientID}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item2',
      minWidth: 300,
      headerName: 'Remittance DateTime',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>
          {row.remittanceDateTime ? row.remittanceDateTime.split('.')[0] : ''}
        </Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item3',
      minWidth: 300,
      headerName: 'Amount Transferred',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.amountTransferred}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item6',
      minWidth: 300,
      headerName: 'Bank Ref Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankRefNumber}</Typography>
    },
    {
      flex: 0.2,
      field: 'item7',
      minWidth: 300,
      headerName: 'Bank Account Holder Name',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.bankAccountHolderName}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item8',
      minWidth: 300,
      headerName: 'Bank Account Number',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.bankAccountNumber}</Typography>
      )
    },
    {
      flex: 0.2,
      field: 'item9',
      minWidth: 300,
      headerName: 'Bank IFSC Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankIFSCCode}</Typography>
    },
    {
      flex: 0.2,
      field: 'item12',
      minWidth: 300,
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
      field: 'item13',
      minWidth: 300,
      headerName: 'Error',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.error}</Typography>
    },
    {
      flex: 0.2,
      field: 'item14',
      minWidth: 300,
      headerName: 'Request Ip',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.request_ip}</Typography>
    },
    {
      flex: 0.2,
      field: 'item15',
      minWidth: 300,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.createdAt?.split('T')[0]}</Typography>
      )
    }
  ]

  const init = async () => {
    setLoading(true)
    const rdata = await getServices({ pagenation: paginationModel, query })
    setRowId('')
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  useEffect(() => {
    ;(async () => {
      let rdata_ = await getAvailableDownload(payouttrx)
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
      }
      rdata_ = await getMerchant()
      if (rdata_.status) setMerchant(rdata_.data)

      const cdata = await get_allcurrency()
      const sdata = await getAllServices()
      const pdata = await getPSPnames(false)
      const trdata = await get_transferLimit()
      if (cdata.status) {
        setSelectedCurrency(cdata.data.find((item: any) => item.label === 'INR'))
        setCurrencyList(cdata.data)
      }
      if (sdata.status) {
        setPspList(sdata.data)
      }
      if (pdata.status) {
        setCurAndNameAll(pdata.data)
      }
      if (trdata.status) {
        const data = trdata.data.filter((item: any) => item?.pspName.toLowerCase().includes('icepe'))
        setTransferLimit(data[0])
        setSchema(createSchema(data[0]))
      }
    })()
  }, [])

  useEffect(() => {
    // When schema changes, reset resolver with updated schema
    if (transferLimit) {
      reset(getValues(), { keepErrors: true, keepDirty: true })
    }
  }, [transferLimit, reset, getValues])

  useEffect(() => {
    init()
  }, [paginationModel, query.checkedAt.end, query.createdAt.end, query.remittanceDateTime.end])

  useEffect(() => {
    if (selectedCurrency) {
      if (selectedCurrency.label == 'INR') {
        setDefaultValues({
          currency: '',
          merchantClientID: '',
          amountTransferred: '',
          transferType: '',
          bankAccountHolderName: '',
          bankAccountNumber: '',
          bankIFSCCode: '',
          bankBankName: '',
          bankBranchName: '',
          remittance_code: ''
        })
      } else {
        setDefaultValues({
          currency: '',
          pspName: '',
          pspTransferType: '',
          bankBankName: '',
          bankBranchName: '',
          remittance_code: ''
        })
      }
    }
  }, [selectedCurrency])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Payout TRX - INR
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />

          <Stack justifyContent='center' alignItems='center'>
            <Stack
              direction='row'
              px={5}
              py={5}
              gap={5}
              sx={{ border: `1px solid ${theme.palette.primary.main}`, borderRadius: '20px' }}
            >
              <Stack alignItems='center' gap={3}>
                <Stack direction='row' alignItems='center' gap={3} paddingLeft={3}>
                  <Typography>Payout Account Balance - ICEPE</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton onClick={handleCheckBalance_ice}>
                      <Icon icon='tabler:refresh' />
                    </IconButton>
                  </Box>
                </Stack>
                <Stack width='100%' px={13}>
                  <Stack direction='row' justifyContent='space-between'>
                    <Typography fontSize={18} fontWeight='bold'>
                      INR
                    </Typography>
                    <Typography fontSize={18}>{icepCredit}</Typography>
                  </Stack>
                </Stack>
                <Typography>{creditICEPTime}</Typography>
              </Stack>
            </Stack>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              {Object.keys(query).map((k: any, index: number) => {
                if (index >= 8 && !isAllFilter) return null
                return (
                  <Grid item md={3} sm={6} xs={12} key={k}>
                    {k.indexOf('Date') > -1 || k.indexOf('At') > -1 ? (
                      <DatePickerWrapper>
                        <DatePicker
                          selectsRange
                          id={'date-range-picker' + k}
                          selected={query[k].start}
                          startDate={query[k].start}
                          endDate={query[k].end}
                          onChange={dates => handleDateRangeChange(dates, k)}
                          shouldCloseOnSelect={false}
                          popperPlacement={'bottom-start'}
                          customInput={<CustomInput label={headerLabel[k]} start={query[k].start} end={query[k].end} />}
                        />
                      </DatePickerWrapper>
                    ) : k.indexOf('pspName') > -1 ? (
                      <CustomTextField
                        onKeyPress={e => {
                          if (e.which == 13) getData()
                        }}
                        select
                        fullWidth
                        value={query[k]}
                        name={k}
                        onChange={queryInputHandler}
                        label={headerLabel[k]}
                      >
                        {curAndNameAll.map((em: any, index: number) => (
                          <MenuItem key={index} value={em.name} style={{ textTransform: 'capitalize' }}>
                            {em.name}
                          </MenuItem>
                        ))}
                      </CustomTextField>
                    ) : (
                      <CustomTextField
                        onKeyPress={e => {
                          if (e.which == 13) getData()
                        }}
                        fullWidth
                        value={query[k]}
                        name={k}
                        onChange={queryInputHandler}
                        label={headerLabel[k]}
                      />
                    )}
                  </Grid>
                )
              })}
              {/*<Grid
                item
                xs={12}
                sm={6}
                md={3}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'end'
                }}
              >
                <Button variant='outlined' onClick={() => setIsAllFilter(!isAllFilter)}>{`${
                  isAllFilter ? 'Collapse' : 'More Filter'
                }`}</Button>
              </Grid>*/}
              {/* <Grid
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'end'
                }}
                item
                md={1.5}
              >
                <Button variant='outlined' onClick={() => getData()}>
                  Search
                </Button>
              </Grid>
              <Grid
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'end'
                }}
                item
                md={1.5}
              >
                <Button variant='outlined' onClick={() => resetSearch()}>
                  Clear
                </Button>
              </Grid> */}
            </Grid>
            <Grid
              display={'flex'}
              justifyContent={'space-between'}
              container
              spacing={6}
              sx={{
                p: 5,
                pb: 3
              }}
            >
              <Grid item md={3}>
                <Button sx={{ mb: 2, mr: 2 }} variant='outlined' onClick={() => getData()}>
                  Search
                </Button>
                <Button sx={{ mb: 2, mr: 2 }} variant='outlined' onClick={() => resetSearch()}>
                Clear

                </Button>
              </Grid>
              <Grid item md={4}>
                <Button
                  sx={{ mb: 2 }}
                  variant='contained'
                  onClick={() => {
                    handleDialogToggle()
                  }}
                >
                  Single Payout
                </Button>
              </Grid>
              <Grid item md={3}>
                <Button
                  component='label'
                  variant='contained'
                  tabIndex={-1}
                  startIcon={<Icon icon='tabler:cloud-upload' />}
                  onClick={() => setUploadingOpen(true)}
                >
                  Batch Payout
                </Button>
              </Grid>
              <Grid item md={2}>
                {isexportavailable ? (
                  <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button'>
                    <Button onClick={handleToggle}>{'EXPORT'}</Button>
                    <Button
                      sx={{ px: '0' }}
                      aria-haspopup='menu'
                      onClick={handleToggle}
                      aria-label='select merge strategy'
                      aria-expanded={exportopen ? 'true' : undefined}
                      aria-controls={exportopen ? 'split-button-menu' : undefined}
                    >
                      <Icon icon='tabler:chevron-down' />
                    </Button>
                  </ButtonGroup>
                ) : null}
                <Popper
                  style={{ zIndex: 100 }}
                  open={exportopen}
                  anchorEl={anchorRef.current}
                  role={undefined}
                  transition
                  disablePortal
                >
                  {({ TransitionProps, placement }) => (
                    <Grow
                      {...TransitionProps}
                      style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
                    >
                      <Paper>
                        <ClickAwayListener onClickAway={handleToggle}>
                          <MenuList id='split-button-menu'>
                            {options.map((option, index) => (
                              <MenuItem
                                key={option}
                                selected={index === selectedIndex}
                                onClick={event => handleMenuItemClick(event, index)}
                              >
                                {option}
                              </MenuItem>
                            ))}
                          </MenuList>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                </Popper>
              </Grid>
            </Grid>
            <DataGrid
              autoHeight
              rows={data.data.map((row: payouttrxRowType, index) => ({ ...row, id: index }))}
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
                  onChange={eventProps => {
                    setSelectedPspName(eventProps.target.value)
                    onChange(eventProps)
                  }}
                  placeholder='PSP Name'
                  error={Boolean(errors['pspName'])}
                  {...(errors['pspName'] && {
                    helperText: errors['pspName']?.message
                  })}
                >
                  {pspList
                    .filter(item => item.currency === selectedCurrency.label)
                    .map((em: any, index: number) => (
                      <MenuItem key={index} value={em.pspName} style={{ textTransform: 'capitalize' }}>
                        {em.pspName}
                      </MenuItem>
                    ))}
                </CustomTextField>
              )}
            />
            {selectedPspName.toLowerCase().indexOf('icep') === -1 && (
              <Controller
                name='currency'
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    select
                    value={value}
                    sx={{ mb: 4 }}
                    label='Currency'
                    onChange={e => {
                      handleCurrencyChange(e.target.value)
                      onChange(e)
                    }}
                    placeholder='Currency'
                    error={Boolean(errors['currency'])}
                    {...(errors['currency'] && {
                      helperText: errors['currency']?.message
                    })}
                  >
                    {currencyList.map((em: any, index: number) => (
                      <MenuItem key={index} value={em.value} style={{ textTransform: 'capitalize' }}>
                        {em.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
            )}

            <Form_elements
              control={control}
              errors={errors}
              pspName={selectedPspName}
              currency={selectedCurrency}
              transferTypes={transferTypes}
              merchantId={merchantId}
            />

            {Object.keys(defaultValues).map(
              (key: string) =>
                key !== 'currency' &&
                key !== 'pspName' &&
                key !== 'pspTransferType' &&
                key !== 'merchantClientID' &&
                key !== 'transferType' &&
                key !== 'status' && (
                  <Controller
                    key={key}
                    name={key as keyof payouttrxRowType}
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        type={key === 'amountTransferred' ? 'number' : 'text'}
                        label={labels[key as keyof payouttrxRowType]}
                        onChange={onChange}
                        placeholder={labels[key as keyof payouttrxRowType]}
                        error={Boolean(errors[key as keyof payouttrxRowType])}
                        {...(errors[key as keyof payouttrxRowType] && {
                          helperText: errors[key as keyof payouttrxRowType]?.message
                        })}
                      />
                    )}
                  />
                )
            )}
            {/* <Controller
              name='status'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  select
                  value={value}
                  sx={{ mb: 4 }}
                  label='Status'
                  onChange={onChange}
                  placeholder='Status'
                  error={Boolean(errors['status'])}
                  {...(errors['status'] && {
                    helperText: errors['status']?.message
                  })}
                >
                  {TRXstatus.map((em: any, index: number) => (
                    <MenuItem key={index} value={em} style={{ textTransform: 'capitalize' }}>
                      {em}
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            /> */}
            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Add Remittance
              </Button>
              <Button onClick={() => setOpen(false)} type='reset' variant='tonal' color='secondary'>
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
                  name='pspName'
                  label='PSP Name'
                  select
                  value={curAndName.pspName}
                  onChange={(e: any) => {
                    setCurAndName({
                      ...curAndName,
                      pspName: e.target.value
                    })
                  }}
                >
                  {curAndNameAll
                    .filter(item => item.sendercurrencyType === curAndName.currencyType)
                    .map((item: any, index: number) => (
                      <MenuItem key={index} value={item.name}>
                        {item.name}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              {(curAndName.pspName.toLowerCase().startsWith('pay5') ||
                curAndName.pspName.toLowerCase().indexOf('inr-to-inr') > -1) && (
                <>
                  <FileUploaderRestrictions
                    setFiles={setFile}
                    files={file}
                    accept={{
                      'application/msword': ['.xlsx', '.xls', '.csv']
                    }}
                    extentions='*.doc, *.docx, *.pdf'
                  />
                  <Button sx={{ mt: 5, width: '100%' }} variant='outlined' onClick={() => downloadTemplate()}>
                    Download Bulk Upload Template
                  </Button>
                </>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={() => setUploadingOpen(false)}>
            Disagree
          </Button>
          <Button color='success' onClick={handleImport}>
            Upload
          </Button>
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
                  {selectedRow.transactionID}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Currency
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.currency?.label}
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
                  PSP Transfer Type
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.pspTransferType}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Merchant Client ID
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.merchantClientID}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Payout Status At
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.checkedAt?.split('.')[0] ?? ''}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Available Balance for Payout
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.balance ?? ''}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Fund Transfer Type
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.type}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  File Name used for Bulk Upload
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.filename}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Remittance DateTime
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.remittanceDateTime?.split('.')[0] ?? ''}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Amount Transferred
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.amountTransferred}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Transfer Type
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.transferType}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Ref Number
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankRefNumber}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Account Holder Name
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankAccountHolderName}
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
                  Bank IFSC Code
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankIFSCCode}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Bank Name
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankBankName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank Branch Name
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bankBranchName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Status
                </Grid>
                <Grid item xs={8}>
                  <CustomChip
                    rounded
                    skin='light'
                    size='small'
                    label={selectedRow.status}
                    color={StausObj[selectedRow.status]}
                    sx={{ textTransform: 'capitalize' }}
                  />
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Error
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.error}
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

export default PayoutTrx
