// ** React Imports
import { ChangeEvent, SyntheticEvent, useEffect, useRef, useState, forwardRef } from 'react'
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
  Grow,
  IconButton,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Stack,
  useTheme
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import { get_allcurrency, get_allusers, getAvailableDownload } from 'src/_api'

import { getNames, getCodes, getName, getCode } from 'country-list'

import { useLoading } from 'src/hooks/useAuth'

//indivaidualy external file.
import {
  getDigit9Services,
  getPSPnamesDigit9,
  getDigit9Codes,
  importServices,
  editDigit9Services,
  addDigit9Services,
  exportDigit9Services,
  exportdownloadDigit9Template,
  checkingDigit9Status,
  checkingDigit9Credit
} from 'src/_api/payouttrx'
import { payouttrxDigitRowType, payouttrxDigit9RowType_ } from 'src/types/apps/payouttrxTypes'
import { apidomain, payouttrx } from 'src/configs'
import CustomChip from 'src/@core/components/mui/chip'
import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from '../../kycmanager/uploadComponent/uploadcomponent'
import * as XLSX from 'xlsx'

import format from 'date-fns/format'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'

interface StatusType {
  [key: string]: ThemeColor
}

interface PickerProps {
  label?: string
  end: Date | null
  start: Date | null
}

const StausObj: StatusType = {
  processing: 'warning',
  failed: 'error',
  REJECTED: 'error',
  success: 'success',
  ACCEPTED: 'success'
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
  sending_amount: 'Sending Amount',
  source_of_income: 'Source of Income',
  purpose_of_txn: 'Purpose of Transaction',
  service_type: 'Service Type',
  senderCustomer: 'Sender Customer',
  sender_IdType: 'Sender ID Type',
  sender_IdCode: 'Sender ID Number',
  receiver_name: 'Receiver Name',
  receiver_nationality: 'Receiver Nationality',
  receiver_IdType: 'Receiver ID Type',
  receiver_IdCode: 'Receiver ID Number',
  receiver_town: 'Receiver Town',
  bankIsoCode: 'Bank ISO Code',
  ibanCode: 'IBAN Code',
  remittance_code: 'Remittance Code'
}

interface CellType {
  row: payouttrxDigit9RowType_
}

const defaultValues: payouttrxDigitRowType = {
  pspName: '',
  sending_amount: '',
  source_of_income: '',
  purpose_of_txn: '',
  service_type: '',
  senderCustomer: '',
  sender_IdType: '',
  sender_IdCode: '',
  receiver_name: '',
  receiver_nationality: '',
  receiver_IdType: '',
  receiver_IdCode: '',
  receiver_town: '',
  bankIsoCode: '',
  ibanCode: '',
  remittance_code: ''
}

interface CreditType {
  currency: string
  closingBalance: number
}

const CustomInput = forwardRef((props: PickerProps, ref) => {
  if (!props.start) return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} />
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`
  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const PayoutTrxDigit9 = () => {
  // ** States
  const theme = useTheme()
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [open, setOpen] = useState<boolean>(false)

  const [curAndNameAll, setCurAndNameAll] = useState<any[]>([])
  const [digit9Credit, setDigit9Credit] = useState<CreditType[]>([])
  const [creditCheckTime, setCreditChecktime] = useState<any>(null)

  const [selectedRow, setSelectedRow] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const [curAndName, setCurAndName] = useState<any>({
    currencyType: '',
    names: '',
    index: ''
  })

  const [rowId, setRowId] = useState<string>('')
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [selectedCurrency, setSelectedCurrency] = useState<any>({})

  const [customerList, setCustomerList] = useState<any[]>([])
  const [senderCustomer, setSenderCustomer] = useState<string>('')
  const [digit9CodeType, setDigit9CodeType] = useState<any>(null)
  const [digit9IdCodeType, setDigit9IdCodeType] = useState<any[]>([])
  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const [uploadingOpen, setUploadingOpen] = useState<boolean>(false)
  const [file, setFile] = useState<File[]>([])

  const [query, setQuery] = useState<any>({
    updatedAt: { start: null, end: null },
    createdAt: { start: null, end: null },
    pspName: '',
    pspTransferType: '',
    bank_iso_code: '',
    sendingAmount: ''
  })

  const headerLabel: any = {
    updatedAt: 'Payout Status At',
    createdAt: 'Created At',
    pspName: 'PSP Name',
    pspTransferType: 'PSP Transfer Type',
    bank_iso_code: 'Bank ISO Code',
    sendingAmount: 'Available Balance for Payout'
  }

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

  const val: any = Object.keys(defaultValues).reduce((pre: any, key: string) => {
    return {
      ...pre,
      [key]: yup.string().required()
    }
  }, {})
  const schema = yup.object().shape(val)

  const handleImport = (e: any) => {
    setLoading(true)
    const excelFile = file.length > 0 ? file[0] : null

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
          resolve(tableData)
        }
        fileReader.onerror = error => {
          reject(error)
        }
      })
      promise.then(async (d: any) => {
        setUploadingOpen(false)
        setLoading(true)
        const rdata = await importServices({ params: d, pagination: paginationModel })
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
    const rdata = await exportDigit9Services(options[index])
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
    const rdata = await exportdownloadDigit9Template()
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
    // Object.keys(defaultValues).forEach(key => setValue(key as keyof payouttrxDigitRowType, ''))
    setOpen(!open)
  }

  const handleRefreshTrx = async (previousData: any) => {
    const rdata = await checkingDigit9Status(previousData)
    if (rdata.status) {
      toast.success(rdata.data.message)
      init()
    }
  }

  const handleCheckBalance = async () => {
    setLoading(true)
    const rdata = await checkingDigit9Credit()
    setLoading(false)
    if (rdata.status) {
      toast.success(rdata.data.message)
      setDigit9Credit(rdata.data?.credit)
      const date = new Date()

      setCreditChecktime(date.toLocaleString())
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

  const resetSearch = async () => {
    setQuery({
      updatedAt: { start: null, end: null },
      createdAt: { start: null, end: null },
      pspName: '',
      pspTransferType: '',
      bank_iso_code: '',
      sendingAmount: ''
    })
    setLoading(true)
    const rdata = await getDigit9Services({
      pagenation: paginationModel,
      query: {
        updatedAt: { start: null, end: null },
        createdAt: { start: null, end: null },
        pspName: '',
        pspTransferType: '',
        merchantClientID: '',
        sendingAmount: ''
      }
    })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }
  const getData = async () => {
    setLoading(true)
    const rdata = await getDigit9Services({ pagenation: paginationModel, query })
    setData(rdata.data)
    setRowId('')
    setLoading(false)
  }

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const onSubmit = async (data: payouttrxDigitRowType) => {
    setLoading(true)
    let rdata
    if (rowId.length > 0) {
      data._id = rowId
      rdata = await editDigit9Services(data)
    } else {
      let integrationType = curAndNameAll.find(pspListItem => pspListItem.pspName === data.pspName)?.integartionType
      rdata = await addDigit9Services({ ...data, integrationType })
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
      field: 'transaction_ref_number',
      minWidth: 200,
      headerName: 'Transaction Number',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            setSelectedRow(row)
            setIsModalOpen(true)
          }}
        >
          {row.transaction_ref_number}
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
      field: 'substatus',
      minWidth: 200,
      headerName: 'Sub Status',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.substatus}</Typography>
    },
    {
      flex: 0.2,
      field: 'sendingAmount',
      minWidth: 200,
      headerName: 'Sending Amount',
      renderCell: ({ row }: CellType) => <Box sx={{ display: 'flex', alignItems: 'center' }}>{row.sendingAmount}</Box>
    },
    {
      flex: 0.2,
      field: 'bank_iso_code',
      minWidth: 200,
      headerName: 'Bank ISO Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bank_iso_code}</Typography>
    },
    {
      flex: 0.2,
      field: 'bank_iban',
      minWidth: 280,
      headerName: 'IBAN',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bank_iban}</Typography>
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
    const cdata = await get_allcurrency()
    const pdata = await getPSPnamesDigit9()
    const sdata = await get_allusers()

    const codeData = await getDigit9Codes()
    setLoading(false)

    if (cdata.status) {
      setCurrencyList(cdata.data)
    }
    if (pdata.status) {
      setCurAndNameAll(pdata.data)
    }
    if (sdata.status) {
      setCustomerList(sdata.data)
    }

    if (codeData.data) {
      setDigit9CodeType(codeData.data.data)

      let id_types = codeData.data.data?.id_types
      let types =
        id_types &&
        id_types.filter((item: any) =>
          ['NATIONAL IDENTITY CARD', 'PASSPORT', 'RESIDENCE PERMIT', 'DRIVING LICENCE'].includes(item.name)
        )
      if (types && types.length) {
        setDigit9IdCodeType(types)
      }
    }
  }

  const init = async () => {
    setLoading(true)
    const rdata = await getDigit9Services({ pagenation: paginationModel })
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
    })()
    handleCheckBalance()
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
                Payout TRX - Digit9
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
                  <Typography>Payout Account Balance</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton onClick={handleCheckBalance}>
                      <Icon icon='tabler:refresh' />
                    </IconButton>
                  </Box>
                </Stack>
                <Stack width='100%' px={13}>
                  {digit9Credit.map((item: CreditType, index: number) => (
                    <Stack direction='row' justifyContent='space-between'>
                      <Typography fontSize={18} fontWeight='bold'>
                        {item.currency}
                      </Typography>
                      <Typography fontSize={18}>{item.closingBalance}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <Typography>{creditCheckTime}</Typography>
              </Stack>
            </Stack>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              {Object.keys(query).map((k: any, index: number) => {
                if (index >= 8) return null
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
                        type={k == 'sendingAmount' ? 'number' : 'text'}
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
              rows={data.data.map((row: payouttrxDigitRowType, index) => ({ ...row, id: index }))}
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
              name='senderCustomer'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  select
                  value={value}
                  sx={{ mb: 4 }}
                  label='Sender Customer'
                  onChange={onChange}
                  placeholder='Sender Customer'
                  error={Boolean(errors['senderCustomer'])}
                  {...(errors['senderCustomer'] && {
                    helperText: errors['senderCustomer']?.message
                  })}
                >
                  {customerList.map((item: any, index: number) => (
                    <MenuItem value={item._id} key={index}>
                      <div>
                        Customer Name: {item.firstname} {item.lastname}
                        <br />
                        Mobile: {item.mobilenumber} <br />
                        Nationality: {item.countryCode}
                      </div>
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />

            {Object.keys(defaultValues).map(
              (key: string) =>
                key !== 'pspName' &&
                key !== 'senderCustomer' && (
                  <Controller
                    key={key}
                    name={key as keyof payouttrxDigitRowType}
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <CustomTextField
                        select={
                          key == 'sender_IdType' ||
                          key == 'receiver_nationality' ||
                          key == 'receiver_IdType' ||
                          key == 'source_of_income' ||
                          key == 'service_type' ||
                          key == 'purpose_of_txn'
                        }
                        fullWidth
                        value={value}
                        sx={{ mb: 4 }}
                        type={key === 'sending_amount' ? 'number' : 'text'}
                        label={labels[key as keyof payouttrxDigitRowType]}
                        onChange={onChange}
                        placeholder={labels[key as keyof payouttrxDigitRowType]}
                        error={Boolean(errors[key as keyof payouttrxDigitRowType])}
                        {...(errors[key as keyof payouttrxDigitRowType] && {
                          helperText: errors[key as keyof payouttrxDigitRowType]?.message
                        })}
                      >
                        {(key == 'sender_IdType' || key == 'receiver_IdType') &&
                          digit9CodeType?.id_types.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.code} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'source_of_income' &&
                          digit9CodeType?.sources_of_incomes.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.code} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'purpose_of_txn' &&
                          digit9CodeType?.purposes_of_transactions.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.code} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'service_type' &&
                          SERVICE_TYPE.map((em: any, index: number) => (
                            <MenuItem key={index} value={em.code} style={{ textTransform: 'capitalize' }}>
                              {em.name}
                            </MenuItem>
                          ))}
                        {key == 'receiver_nationality' &&
                          getNames().map((item, index: number) => (
                            <MenuItem key={index} value={getCode(item)}>
                              {item}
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
                  Transaction Number
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.transaction_ref_number}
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
                  Sub Status
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.substatus}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Sending Amount
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.sendingAmount}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Bank ISO Code
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bank_iso_code}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  IBAN
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.bank_iban}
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
