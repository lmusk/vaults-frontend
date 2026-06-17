// ** React Imports
import React, {
  ChangeEvent,
  forwardRef,
  SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactElement,
  Ref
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
  ListItem,
  ListItemText,
  List,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Collapse,
  IconButton,
  Stack,
  AlertTitle
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import { Breakpoint } from '@mui/material/styles'
import Slide, { SlideProps } from '@mui/material/Slide'

import { styled } from '@mui/material/styles'
import TimelineDot from '@mui/lab/TimelineDot'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineContent from '@mui/lab/TimelineContent'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import TimelineConnector from '@mui/lab/TimelineConnector'
import MuiTimeline, { TimelineProps } from '@mui/lab/Timeline'
import dayjs from 'dayjs'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import CloseIcon from '@mui/icons-material/Close'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import {
  export_statement_clientLedger,
  get_alltypeoftrx,
  get_org_users,
  get_statement_clientLedger,
  get_vaults_va_all,
  getAvailableDownload,
} from 'src/_api'
import { accountstatement, apidomain, isSuperAdmin, pageSizeOptions } from 'src/configs'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Third Party Imports
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import { LoadingContext } from 'src/context/LoadingContext'
import { ClientLedgerStatementRowType } from 'src/_api/accountmanage/client_ledger/type'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import format from 'date-fns/format'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { useAuth } from 'src/hooks/useAuth'
import useClipboard from 'src/@core/hooks/useClipboard'

// Styled Timeline component
const Timeline = styled(MuiTimeline)<TimelineProps>({
  '& .MuiTimelineItem-root': {
    width: '100%',
    '&:before': {
      display: 'none'
    }
  }
})
interface CellType {
  row: ClientLedgerStatementRowType
}

interface QueryType {
  credit: string
  debit: string
  sn: string
  runningBalance: string
  trxDesp1: string
  trxDesp2: string
  dateFrom: DateType
  dateTo: DateType
  org_userid: any
  va_accountid: any
  customer_reference: string,
  transaction_reference: string,
  filter: boolean
  typeof_transaction: any
  transactionId: string
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

const AccountStatement = () => {
  // ** State
  const { user } = useAuth()
  const clipboard = useClipboard()

  const { setLoading } = useContext(LoadingContext)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [item, setItem] = useState<any>({})
  const [alertOpen, setAlertOpen] = useState<boolean>(false)
  const [alertDialog, setAlertDialog] = useState<boolean>(false)
  const [detailModal, setDetailModal] = useState<boolean>(false)
  const [fullWidth, setFullWidth] = useState<boolean>(true)
  const [maxWidth, setMaxWidth] = useState<Breakpoint>('sm')
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'sn',
      minWidth: 80,
      headerName: 'Sl No',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{(row.sn)}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'transactionId',
      minWidth: 350,
      headerName: 'Transaction Id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'info.main', cursor: 'pointer', fontWeight: '600' }} onClick={() => { setItem(row), setDetailModal(true) }}>{row.transactionId}</Typography>
    },
    {
      flex: 0.25,
      field: 'date',
      minWidth: 120,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.date ? dayjs(row.date).format('YYYY-MM-DD') : ''}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 120,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.valueDate ? dayjs(row.valueDate).format('YYYY-MM-DD') : ''}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'remitting_party_name',
      minWidth: 400,
      headerName: 'remitting_party_name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.remitting_party_name}</Typography>
    },
    ...isSuperAdmin(user?.permissionId._id) ?
      [
        {
          flex: 0.25,
          field: 'va_account_name',
          minWidth: 320,
          headerName: 'Account Name',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
        },
      ] : [],
    {
      flex: 0.25,
      field: 'va_account_number',
      minWidth: 200,
      headerName: 'account number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.accountNumber}</Typography>
    },
    {
      flex: 0.25,
      field: 'typeof_transaction',
      minWidth: 200,
      headerName: 'typeof_transaction',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.postfix && row.postfix.length ? row.postfix : row.typeoftransaction}</Typography>
    },
    {
      flex: 0.25,
      field: 'processedstatus',
      minWidth: 180,
      headerName: 'processed status',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: row.processedstatus !== 'processed' ? 'blue' : 'text.secondary' }}>{row.processedstatus ? row.processedstatus : 'processing'}</Typography>
    },
    {
      flex: 0.25,
      field: 'credit',
      minWidth: 100,
      headerName: 'credit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.credit)}</Typography>
    },
    {
      flex: 0.25,
      field: 'debit',
      minWidth: 100,
      headerName: 'debit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.debit)}</Typography>
    },
    ...isSuperAdmin(user?.permissionId._id) ?
      [
        {
          flex: 0.25,
          field: 'fixed_fee',
          minWidth: 110,
          headerName: 'Fixed Fee',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.fixed_fee ? row.fixed_fee : 0}</Typography>
        },
        {
          flex: 0.25,
          field: 'percentage_fee',
          minWidth: 160,
          headerName: 'Percentage Fee',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.percentage_fee ? row.percentage_fee : 0}</Typography>
        },
        {
          flex: 0.25,
          field: 'total_fee',
          minWidth: 110,
          headerName: 'Total Fee',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.total_fee ? row.total_fee : 0}</Typography>
        },
        {
          flex: 0.25,
          field: 'runningBalance',
          minWidth: 200,
          headerName: 'runningBalance',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.runningBalance)}</Typography>
        },
        {
          flex: 0.25,
          field: 'openingBalance',
          minWidth: 200,
          headerName: 'openingBalance',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.openingBalance ? String(row.openingBalance) : ''}</Typography>
        },
        {
          flex: 0.25,
          field: 'accountBalance',
          minWidth: 200,
          headerName: 'accountBalance',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.accountBalance ? String(row.accountBalance) : ''}</Typography>
        },
      ] : [
      ],
    {
      flex: 0.25,
      field: 'own_inward_float',
      minWidth: 300,
      headerName: 'Own Inward float',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{`${row.feetype} ${row.value ? row.value : ''}`}</Typography>
    },
    {
      flex: 0.25,
      field: 'billing_id',
      minWidth: 300,
      headerName: 'Billing Scheme',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.billing_id_name ? row.billing_id_name : ''}</Typography>
    },
    {
      flex: 0.25,
      field: 'customer_reference',
      minWidth: 200,
      headerName: 'customer_reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.customer_reference}</Typography>
    },
    {
      flex: 0.25,
      field: 'transaction_reference',
      minWidth: 250,
      headerName: 'transaction_reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.transaction_reference}</Typography>
    },
    {
      flex: 0.25,
      field: 'customer_uetr',
      minWidth: 400,
      headerName: 'customer_uetr',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.customer_uetr}</Typography>
    },
    {
      flex: 0.25,
      field: 'trxDesp2',
      minWidth: 1500,
      headerName: 'trxDesp2',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{`${row?.transactionId}__${row.commission ? row.commission + '  ' : ''}  ${row.trxDesp2}`}</Typography>
    },

  ]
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
    filter: false,
    transactionId: "",
    sn: "",
    typeof_transaction: ""
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  const [bankAccounts, setBankAccounts] = useState<any[]>([])
  const [typeofTrxs, setTypeofTrxs] = useState<any[]>([])

  const Transition = forwardRef(function Transition(
    props: SlideProps & { children?: ReactElement<any, any> },
    ref: Ref<unknown>
  ) {
    return <Slide direction='up' ref={ref} {...props} />
  })

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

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
    let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const rdata = await export_statement_clientLedger(options[index], {}, timezone)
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

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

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
      filter: false,
      sn: "",
      typeof_transaction: "",
      transactionId: "",

    })
  }

  const getData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_statement_clientLedger({
      pagination: paginationModel, query: {
        ...query,
        org_userid: query.org_userid?._id,
        va_accountid: query.va_accountid?.id,
        typeof_transaction: query.typeof_transaction?._id,
        filter: false
      }
    })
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

    get_vaults_va_all().then(cdata => {
      if (cdata.status) {
        setBankAccounts(cdata.data)
      }
    })

    get_alltypeoftrx().then(cdata => {
      if (cdata.status) {
        setTypeofTrxs(cdata.data)
      }
    })

    get_org_users().then(cdata => {
      if (cdata.status) {
        setOrgUserList(cdata.data)
      }
    })
    setAlertDialog(true)
  }, [])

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
                All Transactions
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5, pb: 0 }} container spacing={1}>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.sn}
                  fullWidth
                  name='sn'
                  placeholder='Serial Number '
                />
              </Grid>
              <Grid md={3} item>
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
              </Grid>
              <Grid md={3} item>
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
              {
                isSuperAdmin(user?.permissionId._id) ?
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
                  </Grid> : null
              }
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
              {/* <Grid md={3} item>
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
              </Grid> */}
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
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.transactionId}
                  fullWidth
                  name='transactionId'
                  placeholder='Transaction ID'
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
              {/* ) : null} */}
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
                              // disabled={index === 2}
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
            </Box>
            <Box display={"flex"} sx={{ padding: "0.5rem" }} >
              <Stack display={"flex"}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: "flex" }}
                  onChange={(e) => { setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value), page: 0 }) }}
                >
                  {pageSizeOptions && pageSizeOptions.map((item: any, i) => (
                    <MenuItem value={item} key={i}>
                      {item}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Stack>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
            <DataGrid
              autoHeight
              // rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
              rows={data.data}
              onSortModelChange={e => {
                if (e.length && (e[0].field)) {
                  setPaginationModel(prev => {
                    return { ...prev, sort: e.length ? e[0] : {} }
                  })
                }
              }}
            />
            <Box display={"flex"} sx={{ padding: "0.5rem" }} >
              <Stack display={"flex"}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: "flex" }}
                  onChange={(e) => { setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value), page: 0 }) }}
                >
                  {pageSizeOptions && pageSizeOptions.map((item: any, i) => (
                    <MenuItem value={item} key={i}>
                      {item}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Stack>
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
        open={detailModal}
        keepMounted
        onClose={() => setDetailModal(false)}
        aria-labelledby='transaction-detail-modal'
        aria-describedby='alert-dialog-slide-description'
        // TransitionComponent={Transition}
        maxWidth={maxWidth}
        fullWidth={fullWidth}
      >
        <DialogTitle id='max-width-dialog-title' sx={{ display: 'flex', alignItems: 'center', '& svg': { mr: 3 } }}>
          <Icon fontSize='1.25rem' icon='tabler:list-details' />
          <Typography variant='h5'>Transaction Details &nbsp; <span style={{ fontSize: '12px' }}>(SL NO: {item?.sn})</span></Typography>
        </DialogTitle>
        <DialogContent>
          <Collapse in={alertOpen}>
            <Alert
              variant='standard'
              severity='info'
              action={
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={() => {
                    setAlertOpen(false);
                  }}
                >
                  <CloseIcon fontSize="inherit" />
                </IconButton>
              }
              sx={{ mb: 4, '& .MuiAlert-icon': { backgroundColor: 'transparent' } }}
            >
              Copied transaction
            </Alert>
          </Collapse>
          <Timeline>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color='warning' sx={{ mt: 1.5 }} />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ pt: 0, mt: 0, mb: theme => `${theme.spacing(1)} !important` }}>
                <Typography variant='h6' sx={{ mr: 2, mb: 0.5 }}>Main Details</Typography>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Transaction ID:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item?.transactionId}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Date:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.date ? dayjs(item.date).format('YYYY-MM-DD HH:MM:DD') : ''}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Value Date:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.valueDate ? dayjs(item.valueDate).format('YYYY-MM-DD HH:MM:DD') : ''}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Remitting Part Name:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.remitting_party_name ? item.remitting_party_name : ''}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Type Of Transaction:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.postfix && item.postfix.length ? item.postfix : item.typeoftransaction}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Processed Status:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.processedstatus ? item.processedstatus : 'processing'}</Typography>
                </Box>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color='primary' />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                <Typography variant='h6' sx={{ mr: 2, mb: 0.5 }}>Account Details</Typography>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Account Name:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.name ? item.name : ''}</Typography>
                </Box>
                <Box display='flex' alignItems='center' justifyContent='space-between'>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Account Number:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.accountNumber ? item.accountNumber : ''}</Typography>
                </Box>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color='info' />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                <Typography variant='h6' sx={{ mr: 2, mb: 0.5 }}>Commission Details</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Credit:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.credit ? Number(item.credit).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Debit:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.debit ? Number(item.debit).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Fixed Fee:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.fixed_fee ? Number(item.fixed_fee).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Percentage Fee:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.percentage_fee ? Number(item.percentage_fee).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Total Fee:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.total_fee ? Number(item.total_fee).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Running Balance:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.runningBalance ? Number(item.runningBalance).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Opening Balance:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.openingBalance ? Number(item.openingBalance).toFixed(2) : '0.00'}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Account Balance:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.accountBalance ? Number(item.accountBalance).toFixed(2) : '0.00'}</Typography>
                </Box>
              </TimelineContent>
            </TimelineItem>

            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot color='success' />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent sx={{ mt: 0, mb: theme => `${theme.spacing(2)} !important` }}>
                <Typography variant='h6' sx={{ mr: 2, mb: 0.5 }}>Billing Details</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Own Inward Float:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{`${item.feetype} ${item.value ? item.value : ''}`}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Billing Scheme:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.billing_id_name ? item.billing_id_name : ''}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Customer Reference:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.customer_reference ? item.customer_reference : ''}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Tranaction Reference:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.transaction_reference ? item.transaction_reference : ''}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600 }}>Customer UETR:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{item.customer_uetr ? item.customer_uetr : ''}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <Typography variant='body2' sx={{ mb: 1, fontWeight: 600, pr: 3 }}>TrxDesp2:</Typography>
                  <Typography variant='body2' sx={{ mb: 1 }}>{`${item?.transactionId}__${item.commission ? item.commission + '  ' : ''}  ${item.trxDesp2}`}</Typography>
                </Box>

              </TimelineContent>
            </TimelineItem>
          </Timeline>

        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='info' variant='tonal' onClick={() => {
            clipboard.copy(`
              Transaction Details (SL NO: ${item?.sn})

              Main Details
              Transaction ID: ${item?.transactionId}
              Date: ${item.date ? dayjs(item.date).format('YYYY-MM-DD HH:MM:DD') : ''}
              Value Date: ${item.valueDate ? dayjs(item.valueDate).format('YYYY-MM-DD HH:MM:DD') : ''}
              Remitting Part Name: ${item.remitting_party_name ? item.remitting_party_name : ''}
              Type Of Transaction: ${item.postfix && item.postfix.length ? item.postfix : item.typeoftransaction}
              Processed Status: ${item.processedstatus ? item.processedstatus : 'processing'}

              Account Details
              Account Name: ${item.name ? item.name : ''}
              Account Number: ${item.accountNumber ? item.accountNumber : ''}

              Commission Details
              Credit: ${item.credit ? Number(item.credit).toFixed(2) : '0.00'}
              Debit: ${item.debit ? Number(item.debit).toFixed(2) : '0.00'}
              Fixed Fee: ${item.fixed_fee ? Number(item.fixed_fee).toFixed(2) : '0.00'}
              Percentage Fee: ${item.percentage_fee ? Number(item.percentage_fee).toFixed(2) : '0.00'}
              Total Fee: ${item.total_fee ? Number(item.total_fee).toFixed(2) : '0.00'}
              Running Balance: ${item.runningBalance ? Number(item.runningBalance).toFixed(2) : '0.00'}
              Opening Balance: ${item.openingBalance ? Number(item.openingBalance).toFixed(2) : '0.00'}
              Account Balance: ${item.accountBalance ? Number(item.accountBalance).toFixed(2) : '0.00'}

              Billing Details
              Own Inward Float: ${item.feetype} ${item.value ? item.value : ''}
              Billing Scheme: ${item.billing_id_name ? item.billing_id_name : ''}
              Customer Reference: ${item.customer_reference ? item.customer_reference : ''}
              Customer Reference: ${item.customer_reference ? item.customer_reference : ''}
              Transaction Reference: ${item.transaction_reference ? item.transaction_reference : ''}
              Customer UETR: ${item.customer_uetr ? item.customer_uetr : ''}
              TrxDesp2: ${item?.transactionId}__${item.commission ? item.commission + '  ' : ''}  ${item.trxDesp2}
              `)
            setAlertOpen(true)
            setTimeout(() => setAlertOpen(false), 2000)
          }
          }>Copy</Button>
          <Button color='error' onClick={() => setDetailModal(false)}>Close</Button>
        </DialogActions>
      </Dialog >

      <Dialog
        aria-labelledby='customized-dialog-title'
        open={alertDialog}
        sx={{ '.MuiDialog-container': { height: 'auto' } }}
      >
        <DialogContent sx={{ padding: '0 !important' }}>
          <Box display='flex' alignItems='center' justifyContent='space-between' sx={{ float: 'right' }}>
            <Collapse in={true}>
              <Alert
                sx={{ '& .MuiAlert-icon': { backgroundColor: 'transparent' } }}
                variant='standard'
                severity='info'
                action={
                  <IconButton
                    aria-label="close"
                    color="inherit"
                    size="small"
                    onClick={() => {
                      setAlertDialog(false);
                    }}
                  >
                    <CloseIcon fontSize="inherit" />
                  </IconButton>
                }
              >
                <AlertTitle>Alert</AlertTitle>
                Click Transaction ID to view and copy details in the pop-up.
              </Alert>
            </Collapse>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default AccountStatement
