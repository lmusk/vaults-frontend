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
  ListItem,
  ListItemText,
  List,
  Tooltip,
  IconButton,
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
// ** Icon Imports
import Icon from 'src/@core/components/icon'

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
import { accountstatement, apidomain, isSuperAdmin, OTT_CHARGES, pageSizeOptions, REMITTANCE_OTT } from 'src/configs'
import { Stack } from '@mui/system'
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
import toast from 'react-hot-toast'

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

  const { setLoading } = useContext(LoadingContext)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'sn',
      minWidth: 200,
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
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.transactionId}</Typography>
    },
    {
      flex: 0.25,
      field: 'date',
      minWidth: 120,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{String(row.date).toString()?.split('T')[0]}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 120,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{String(row.valueDate).toString()?.split('T')[0]}</Typography>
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
          minWidth: 200,
          headerName: 'Account Name',
          renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
        },
      ] : [

      ],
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
      minWidth: 300,
      headerName: 'typeof_transaction',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.postfix && row.postfix.length ? row.postfix : row.typeoftransaction}</Typography>
    },
    {
      flex: 0.25,
      field: 'processedstatus',
      minWidth: 300,
      headerName: 'processed status',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.processedstatus ? row.processedstatus : 'processing'}</Typography>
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
      ] : [
      ],
    {
      flex: 0.25,
      field: 'own_inward_float',
      minWidth: 300,
      headerName: 'Own Inward float',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{`${row.feetype} ${row.value}`}</Typography>
    },
    {
      flex: 0.25,
      field: 'billing_id',
      minWidth: 300,
      headerName: 'Billing Scheme',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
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
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{`${row?.transactionId}__${row.commission? row.commission + '  ' : ''}  ${row.trxDesp2}`}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'download',
      headerName: 'Downloads',
      renderCell: ({ row }: CellType) => (
        <Tooltip placement='top' title='Download Invoice File '>
          <IconButton sx={{ m: 'auto' }} color='info' onClick={() => downloadFile(row.invoice_filename)} >
            <Icon icon='tabler:download' />
          </IconButton>
        </Tooltip>
      )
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
    typeof_transaction: [OTT_CHARGES, REMITTANCE_OTT]
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  const [bankAccounts, setBankAccounts] = useState<any[]>([])
  const [typeofTrxs, setTypeofTrxs] = useState<any[]>([])

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  const downloadFile = async (filename: string) => {
    let fileURL = filename
    if (!fileURL) {
      toast.error('There is no invoice file to download')
      return
    }
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${fileURL}`
    a.download = fileURL
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(fileURL);
  }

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
    const rdata = await export_statement_clientLedger(options[index], {
      ...query,
      org_userid: query.org_userid?._id,
      va_accountid: query.va_accountid?.id,
      typeof_transaction: [OTT_CHARGES, REMITTANCE_OTT],
      filter: false
    })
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
      transactionId: "",
      typeof_transaction: [OTT_CHARGES, REMITTANCE_OTT],
    })
  }

  const getData = useCallback(async () => {
    setLoading(true)
    const rdata = await get_statement_clientLedger({
      pagination: paginationModel, query: {
        ...query,
        org_userid: query.org_userid?._id,
        va_accountid: query.va_accountid?.id,
        typeof_transaction: [OTT_CHARGES, REMITTANCE_OTT],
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
                Outward Transactions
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
              {/* <Grid md={3} item>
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
                </Grid> */}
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
    </>
  )
}

export default AccountStatement
