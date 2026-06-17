// ** React Imports
import React, {
  ChangeEvent,
  forwardRef,
  SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'
// ** MUI Imports
import {
  Box,
  Card,
  Grid,
  Button,
  Typography,
  Popper,
  Grow,
  ClickAwayListener,
  MenuList,
  MenuItem,
  Paper,
  ButtonGroup,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  IconButton,
  ListItem,
  ListItemText,
  List,
  Tabs,
  Tab
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import {
  delete_masterstatement,
  export_masterstatement_with_query,
  get_allOrgbilling,
  get_alltypeoftrx,
  get_masterstatement,
  get_org_users,
  get_statement_clientLedger,
  get_vaults_va_all,
  getAvailableDownload,
  import_masterstatement,
} from 'src/_api'
import { MasterStatementRowType } from 'src/_api/accountmanage/masterstatements/type'
import { accountstatement, accountstatement_editaction, apidomain } from 'src/configs'
import { Stack } from '@mui/system'
import CustomTextField from 'src/@core/components/mui/text-field'
// ** Third Party Imports
import { subMonths } from 'date-fns'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import { LoadingContext } from 'src/context/LoadingContext'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import toast from 'react-hot-toast'
// import ProcessStatement from "./processStatement"
// import CreatePrice from './createStatement'
import format from 'date-fns/format'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { Theme, useTheme } from '@mui/material/styles'
import { formatDateToCurrentTimezone } from 'src/@core/utils/format'


interface CellType {
  row: MasterStatementRowType
}

interface QueryType {
  credit: string
  debit: string
  runningBalance: string
  trxDesp1: string
  trxDesp2: string
  dateFrom: DateType
  dateTo: DateType
  org_userid: any
  va_accountid: any
  customer_reference: string,
  transaction_reference: string,
  typeof_transaction: any
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const AccountStatement = () => {
  // ** State
  const theme = useTheme()

  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'sn',
      minWidth: 120,
      headerName: 'Sl No',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{(row.sn)}</Typography>
    },
    {
      flex: 0.25,
      field: 'date',
      minWidth: 120,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{formatDateToCurrentTimezone(row.date)}</Typography>
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 120,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{formatDateToCurrentTimezone(row.valueDate)}</Typography>
    },
    {
      flex: 0.25,
      field: 'remitting_party_name',
      minWidth: 200,
      headerName: 'remitting_party_name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.remitting_party_name}</Typography>
    },
    {
      flex: 0.25,
      field: 'va_account_name',
      minWidth: 200,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.name}</Typography>
    },
    {
      flex: 0.25,
      field: 'va_account_number',
      minWidth: 200,
      headerName: 'account number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.accountNumber}</Typography>
    },
    {
      flex: 0.25,
      field: 'typeof_transaction',
      minWidth: 150,
      headerName: 'typeof_transaction',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.typeoftransaction}</Typography>
    },
    {
      flex: 0.25,
      field: 'debit',
      minWidth: 100,
      headerName: 'debit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{String(row.debit)}</Typography>
    },
    {
      flex: 0.25,
      field: 'credit',
      minWidth: 100,
      headerName: 'credit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{String(row.credit)}</Typography>
    },

    {
      flex: 0.25,
      field: 'runningBalance',
      minWidth: 100,
      headerName: 'runningBalance',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.runningBalance ? String(row.runningBalance) : '0'}</Typography>
    },
    {
      flex: 0.25,
      field: 'customer_reference',
      minWidth: 200,
      headerName: 'customer_reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.customer_reference}</Typography>
    },
    {
      flex: 0.25,
      field: 'transaction_reference',
      minWidth: 200,
      headerName: 'transaction_reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.transaction_reference}</Typography>
    },
    {
      flex: 0.25,
      field: 'customer_uetr',
      minWidth: 200,
      headerName: 'customer_uetr',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.customer_uetr}</Typography>
    },
    {
      flex: 0.25,
      field: 'transactionId',
      minWidth: 200,
      headerName: 'Transaction Id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.transactionId}</Typography>
    },

    {
      flex: 0.25,
      field: 'trxDesp1',
      minWidth: 250,
      headerName: 'Transaction Description 1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.trxDesp1}</Typography>
    },

    {
      flex: 0.25,
      field: 'trxDesp2',
      minWidth: 1200,
      headerName: 'Transaction Description 2',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row?.trxDesp2}</Typography>
    },
    {
      flex: 0.25,
      field: 'remarks',
      minWidth: 200,
      headerName: 'remarks',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.remarks}</Typography>
    },

    {
      flex: 0.25,
      field: 'Processed Status',
      minWidth: 120,
      headerName: 'Processed Status',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{(row.processedstatus)}</Typography>
    },
    {
      flex: 0.25,
      field: 'processed Date',
      minWidth: 120,
      headerName: 'processedDate',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus === "processed" ? theme.palette.primary.main : "" }}>{row.processedDate && row.processedDate.length ? String(row.processedDate).toString()?.split('T')[0] : ""}</Typography>
    },
  ]
  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })
  const { setLoading } = useContext(LoadingContext)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [query, setQuery] = useState<QueryType>({
    credit: '',
    debit: '',
    runningBalance: '',
    trxDesp1: '',
    trxDesp2: '',
    dateFrom: subMonths(new Date(), 1),
    dateTo: new Date(),
    org_userid: null,
    va_accountid: null,
    customer_reference: "",
    transaction_reference: "",
    typeof_transaction: ""
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [uploadingOpen, setUploadingOpen] = useState<boolean>(false)
  const [file, setFile] = useState<File[]>([])
  const [isAddavailable, setIsAddavailable] = useState<boolean>(false)
  const [processmodal, setProcessmodal] = useState<boolean>(false)
  const handleProcessToggle = () => setProcessmodal(!processmodal)
  const [billingorglist, setBillingorglist] = useState<any[]>([])
  const [orgUserList, setOrgUserList] = useState<any[]>([])
  const [item, setItem] = useState<MasterStatementRowType>({
    id: '',
    date: new Date(),
    valueDate: new Date(),
    trxDesp1: '',
    trxDesp2: '',
    order_id: 0,
    transactionId: '',
    credit: 0,
    debit: 0,
    runningBalance: 0,
    amount: 0,
    va_account_name: '',
    va_account_number: '',
    remarks: '',
    remitting_party_name: '',
    customer_uetr: '',
    customer_reference: '',
    transaction_reference: '',
    typeof_transaction: '',
  })

  const [va_accountid, setVa_accountid] = useState<any>(null)
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [update, setUpdate] = useState<boolean>(false)
  const [bankAccounts, setBankAccounts] = useState<any[]>([])
  const [typeofTrxs, setTypeofTrxs] = useState<any[]>([])
  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)
  const handleClose = () => setConfirmationopen(false)

  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    if (value - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: value - 1
        }
      })
    }
  }

  const handleInputVal = (event: any) => {
    setQuery({
      ...query,
      [event.target.name]: event.target.value
    })
  }

  const columns: GridColDef[] = [
    // {
    //   flex: 0.15,
    //   minWidth: 150,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => (
    //     <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //       <Tooltip placement='top' title='Process.'>
    //         <IconButton color='success' onClick={() => handleEditProcessing(row)}>
    //           <Icon icon="tabler:square-rounded-letter-p" />
    //         </IconButton>
    //       </Tooltip>
    //       <Tooltip placement='top' title='Edit Statement.'>
    //         <IconButton color='primary' onClick={() => handleEditPricing(row)}>
    //           <Icon icon='tabler:edit' />
    //         </IconButton>
    //       </Tooltip>
    //       <Tooltip placement='top' title='Delete Statement.'>
    //         <IconButton color='error' onClick={() => handleDelete(row)}>
    //           <Icon icon='tabler:trash' />
    //         </IconButton>
    //       </Tooltip>
    //     </Box>
    //   )
    // },
    ...defaultColumns
  ]
  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)

  // ** Ref
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    if (!va_accountid) {
      setLoading(false)
      return toast.error("select VA Account.")
    }
    const rdata = await export_masterstatement_with_query(options[index], { from: query.dateFrom?.toString(), to: query.dateTo?.toString(), va_accountid: va_accountid.id })
    setLoading(false)
    setUploadingOpen(false)
    if (rdata.status) {
      let a = window.document.createElement('a')
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      a.href = `${apidomain}/${rdata.data}`
      let e: any = window.document.createEvent('MouseEvents')
      e.initMouseEvent('click', true, true)
      a.dispatchEvent(e)
    } else {
      toast.error("Error exporting");
    }
  }
  const handleDelete = (row: MasterStatementRowType) => {
    setConfirmationopen(true)
    setItem(row)
  }
  const handleEditPricing = (row: MasterStatementRowType) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }
  const handleEditProcessing = (row: MasterStatementRowType) => {
    // setItem(row)
    // handleProcessToggle()
    if (row.isupdated) {
      toast.error('Transaction is already processed or edited.')
      return;
    } else {
      if (row.va_accountid && row.typeof_transactionid) {
        handleProcessToggle();
        setItem(row)
      } else {
        toast.error('Please select valid account and transaction type.')
      }
    }
  }

  // const handleImport = (e: any) => {
  //   // if (!org_userid.length) {
  //   //   toast.error('Please select organization Id')
  //   //   return
  //   // }
  //   // if (!bank_id.length) {
  //   //   toast.error('Please select Bank')
  //   //   return
  //   // }

  //   // setLoading(true)
  //   const excelFile = file.length > 0 ? file[0] : null

  //   if (excelFile) {
  //     const promise = new Promise((resolve, reject) => {
  //       const fileReader = new FileReader()
  //       fileReader.readAsArrayBuffer(excelFile)
  //       fileReader.onload = e => {
  //         const bufferArray = e.target?.result
  //         const wb = XLSX.read(bufferArray, {
  //           type: 'buffer'
  //         })
  //         const wsname = wb.SheetNames[0]
  //         const ws = wb.Sheets[wsname]

  //         // Step 1: Extract account detail and opening balance, etc.
  //         const bankDetail = ws['B1'] ? ws['B1'].v : null
  //         const openingBalance = ws['B3'] ? ws['B3'].v : null
  //         const ledgerBalance = ws['B4'] ? ws['B4'].v : null
  //         const availableBalance = ws['B4'] ? ws['B4'].v : null

  //         const sheetData: (string | number | null)[][] = XLSX.utils.sheet_to_json(ws, { header: 1 }) // Define as array of arrays

  //         const tableHeader: string[] = sheetData[5] as string[]
  //         const tableBody = sheetData.slice(6, sheetData.length - 2) // remove first 5 lines and 2 lines of excel data for only table data

  //         const tableData = tableBody.map(row => {
  //           const rowData: { [key: string]: string | number | null } = {}
  //           tableHeader.map((field, index) => {
  //             rowData[field] = row[index] || null // Map the row values to the header fields
  //           })
  //           return rowData
  //         })

  //         const data = {
  //           bankDetail,
  //           openingBalance,
  //           ledgerBalance,
  //           availableBalance,
  //           tableData,
  //           // bank_id,
  //           // org_userid
  //         }
  //         resolve(data)
  //       }
  //       fileReader.onerror = error => {
  //         reject(error)
  //       }
  //     })
  //     promise.then(async (d: any) => {
  //       setLoading(true)
  //       const rdata = await import_masterstatement({ params: d, pagination: paginationModel, query })
  //       setLoading(false)
  //       setUploadingOpen(false)
  //       if (rdata.status) {
  //         toast.success('successfully imported.')
  //         setData(rdata.data)
  //       }
  //     })
  //   }
  //   // setLoading(false)
  // }

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

  // const onDeleteSubmit = async () => {
  //   setLoading(true)
  //   const rdata = await delete_masterstatement({ _id: item?.id, pagination: paginationModel, query })
  //   setLoading(false)
  //   if (rdata.status) {
  //     toast.success('successfully deleted.')
  //     setData(rdata.data)
  //   }
  //   handleClose()
  // }
  const resetHandle = async () => {
    setQuery({
      credit: '',
      debit: '',
      runningBalance: '',
      trxDesp1: '',
      trxDesp2: '',
      dateFrom: subMonths(new Date(), 1),
      dateTo: new Date(),
      org_userid: null,
      va_accountid: null,
      customer_reference: "",
      transaction_reference: "",
      typeof_transaction: "",
    }),
      setIsMonthSelected(-1);
  }

  const getData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_statement_clientLedger({ pagination: paginationModel, query: { ...query, org_userid: query.org_userid?._id, va_accountid: query.va_accountid?.id, typeof_transaction: query.typeof_transaction?._id } })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }, [paginationModel, query])

  const init = useCallback(async () => {
    const rdata_ = await getAvailableDownload(accountstatement)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }

    getAvailableDownload(accountstatement_editaction).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsAddavailable(true)
      } else {
      }
    })

    // get_allOrgbilling().then(cdata => {
    //   if (cdata.status) {
    //     setBillingorglist(cdata.data)
    //   }
    // })

    get_vaults_va_all().then(cdata => {
      if (cdata.status) {
        setBankAccounts(cdata.data)
        if (cdata.data && cdata.data.length) {
          setVa_accountid(cdata.data[0])
        }
      }
    })

    get_alltypeoftrx().then(cdata => {
      if (cdata.status) {
        setTypeofTrxs(cdata.data)
      }
    })

    // get_org_users().then(cdata => {
    //   if (cdata.status) {
    //     setOrgUserList(cdata.data)
    //   }
    // })

  }, [])

  // *tab
  const [tabIndex, setTabIndex] = useState<number>(0)
  const [isMonthSelected, setIsMonthSelected] = useState<number>(-1)
  const a11yProps = (index: number) => {
    return {
      id: `simple-tab-${index}`,
      'aria-controls': `simple-tabpanel-${index}`,
    };
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabIndex(newValue);
  };

  const getMonthStartAndEndDate = (year: number, month: number) => {
    const monthIndex = month;
    const startDate = new Date(year, monthIndex, 1);
    const endDate = new Date(year, monthIndex + 1, 0);
    return { startDate, endDate };
  }

  const handleChangeMonth = async (monthIdx: number) => {
    setIsMonthSelected(monthIdx);
    let { startDate, endDate } = await getMonthStartAndEndDate(new Date().getFullYear(), monthIdx);
    setQuery({ ...query, dateFrom: startDate, dateTo: endDate })
  }

  const CustomTabPanel = (props: TabPanelProps) => {
    const { children, value, index, ...other } = props;

    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
      </div>
    );
  }

  useEffect(() => {
    getData()
  }, [getData])

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Bank Statement
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5, pb: 0 }} container spacing={1}>
              <Grid item xs={12}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                  <Tab label="eStatements" {...a11yProps(0)} />
                </Tabs>
                <CustomTabPanel value={tabIndex} index={0}>
                  <Stack direction='row'>
                    <Grid xs={12} md={9} item>
                      {shortMonths.map((month, index) => (
                        <Button onClick={() => handleChangeMonth(index)} key={index} variant="outlined" sx={{ p: 2, pl: 3, pr: 3, m: 1, borderRadius: theme.shape.borderRadius * .5, bgcolor: index == isMonthSelected ? 'primary.main' : '', color: index == isMonthSelected ? 'white' : '' }}>
                          {month}
                        </Button>
                      ))}
                    </Grid>
                    <Grid xs={12} md={3} item>
                      <DatePickerWrapper>
                        <DatePicker
                          selectsRange
                          id='date-range-picker'
                          startDate={query.dateFrom}
                          endDate={query.dateTo}
                          onChange={(dates: any) => {
                            const [start, end] = dates
                            setIsMonthSelected(-1)
                            setQuery({ ...query, dateFrom: start, dateTo: end })
                          }}
                          shouldCloseOnSelect={false}
                          popperPlacement={'bottom-start'}
                          customInput={<CustomInput start={query.dateFrom as Date} end={query.dateTo as Date} />}
                        />
                      </DatePickerWrapper>
                    </Grid>
                  </Stack>
                </CustomTabPanel>
              </Grid>
            </Grid>
            {tabIndex === 0 ? (
              <>
                <Grid sx={{ p: 5, pb: 0 }} container spacing={1}>
                  {/* <Grid md={3} item>
                    <DatePickerWrapper>
                      <DatePicker
                        selectsRange
                        id='date-range-picker'
                        startDate={query.dateFrom}
                        endDate={query.dateTo}
                        onChange={(dates: any) => {
                          const [start, end] = dates
                          setQuery({ ...query, dateFrom: start, dateTo: end })
                        }}
                        shouldCloseOnSelect={false}
                        popperPlacement={'bottom-start'}
                        customInput={<CustomInput start={query.dateFrom as Date} end={query.dateTo as Date} />}
                      />
                    </DatePickerWrapper>
                  </Grid> */}
                  {/* <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  options={bankAccounts}
                  value={query.va_accountid}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'va_accountid', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={(option: any) => `${option.name} ${option.accountNumber}` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      // label='From'
                      placeholder='Account Name/Number'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={`${option.name} ${option.accountNumber}`} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  options={orgUserList}
                  value={query.org_userid}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'org_userid', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.id || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      // label='From'
                      placeholder='ORG ID'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={`${option.id}${option.username}`} />
                    </ListItem>
                  )}
                />
              </Grid> */}
                  <Grid md={3} item>
                    <CustomAutocomplete
                      autoHighlight
                      sx={{ mb: 4 }}
                      options={typeofTrxs}
                      value={query.typeof_transaction}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      onChange={(e, data) => {
                        handleInputVal({ target: { name: 'typeof_transaction', value: data } })
                      }}
                      ListboxComponent={List}
                      getOptionLabel={option => option.label || ''}
                      renderInput={params => (
                        <CustomTextField
                          {...params}
                          // label='From'
                          placeholder='type of transaction'
                        />
                      )}
                      renderOption={(props, option) => (
                        <ListItem {...props} value={option._id} key={option._id}>
                          <ListItemText primary={`${option.label}`} />
                        </ListItem>
                      )}
                    />
                  </Grid>
                  <Grid md={3} item>
                    <CustomTextField
                      onKeyPress={e => {
                        if (e.which == 13) getData()
                      }}
                      onChange={handleInputVal}
                      value={query.customer_reference}
                      fullWidth
                      name='customer_reference'
                      placeholder='customer_reference'
                    />
                  </Grid>
                  <Grid md={3} item>
                    <CustomTextField
                      onKeyPress={e => {
                        if (e.which == 13) getData()
                      }}
                      onChange={handleInputVal}
                      value={query.transaction_reference}
                      fullWidth
                      name='transaction_reference'
                      placeholder='transaction_reference'
                    />
                  </Grid>

                  <Grid md={3} item>
                    <CustomTextField
                      onKeyPress={e => {
                        if (e.which == 13) getData()
                      }}
                      onChange={handleInputVal}
                      value={query.trxDesp2}
                      fullWidth
                      name='trxDesp2'
                      placeholder='Transaction Description2'
                    />
                  </Grid>
                </Grid>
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
                  <Stack direction='row' gap={2}>

                    <Button variant='outlined' onClick={() => getData()}>
                      Search
                    </Button>
                    <Button variant='outlined' onClick={resetHandle}>
                      Clear
                    </Button>
                  </Stack>

                  {/* {isexportavailable ? ( */}
                  <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button'>
                    <Button onClick={() => setUploadingOpen(true)}>{'EXPORT'}</Button>
                  </ButtonGroup>

                </Box>
                <DataGrid
                  autoHeight
                  rows={data.data.map((row: any, index) => ({ ...row, id: row._id }))}
                  columns={columns}
                  disableRowSelectionOnClick
                  hideFooterPagination={true}
                  onSortModelChange={e => {
                    if (e.length && (e[0].field)) {
                      setPaginationModel(prev => {
                        return { ...prev, sort: e.length ? e[0] : {} }
                      })
                    }
                  }}
                />
                <Box sx={{ mb: 4 }}>
                  <Pagination
                    count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                    page={paginationModel.page + 1}
                    onChange={handleChange}
                  />
                </Box>
              </>
            ) : ''}
          </Card>
        </Grid>
      </Grid>

      <Dialog
        open={uploadingOpen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        maxWidth='md'
        fullWidth
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            setUploadingOpen(false)
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <Box
            sx={{
              mt: 0,
              mx: 'auto',
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              minHeight: 200,
              justifyContent: "center"
            }}
          >
            <Grid container gap={1}>
              <Grid md={7} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  options={bankAccounts}
                  value={va_accountid}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    setVa_accountid(data)
                    // handleInputVal({ target: { name: 'va_accountid', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={(option: any) => `${option.name} ${option.accountNumber}` || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      // label='From'
                      placeholder='Account Name/Number'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={`${option.name} ${option.accountNumber}`} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={4} item>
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
          </Box>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={() => setUploadingOpen(false)}>
            Close
          </Button>
          {/* <Button color='success' onClick={handleImport}>
            Upload
          </Button>
        */}
        </DialogActions>
      </Dialog>
      {/* <Dialog
        open={confirmationopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleClose()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>It will be deleted from DB</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleClose}>
            Disagree
          </Button>
          <Button color='success' onClick={onDeleteSubmit}>
            Agree
          </Button>
        </DialogActions>
      </Dialog> */}
      {/* <CreatePrice
        setData={setData}
        item={item}
        paginationModel={paginationModel}
        update={update}
        handleDialogToggle={handleDialogToggle}
        open={open}
        query={query}
        bankAccounts={bankAccounts}
        typeofTrxs={typeofTrxs}
      />
      <ProcessStatement
        // setData={setData}
        item={item}
        paginationModel={paginationModel}
        getData={getData}
        handleDialogToggle={handleProcessToggle}
        open={processmodal}
        bankAccounts={bankAccounts}
        billingorglist={billingorglist}
      /> */}
    </>
  )
}

export default AccountStatement
