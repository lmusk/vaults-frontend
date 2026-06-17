// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import {
  ButtonGroup,
  ClickAwayListener,
  Dialog,
  DialogContent,
  DialogTitle,
  Grow,
  IconButton,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Stack,
  Tooltip
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
// ** actions
import { getAvailableDownload, get_allOrgbilling, get_all_dashboard_vaccounts_va, get_alltypeoftrx, get_currencyList, get_org_users, get_vaults_va_all } from 'src/_api'
import { apidomain, IBAN_ass, pageSizeOptions } from 'src/configs'
import { useLoading } from 'src/hooks/useAuth'
// ** Third Party Imports
import format from 'date-fns/format'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import {
  get_balancehistory,
  export_balancehistory,
  update_accountbalance_history
} from 'src/_api/accountmanage/balancehistory'
import { ThemeColor } from 'src/@core/layouts/types'
import { Column_BalanceHistoryROWTYPE } from 'src/_api/accountmanage/balancehistory/type'
// ** Third Party Imports
import { subMonths } from 'date-fns'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import toast from 'react-hot-toast'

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

interface StatusType {
  [key: string]: ThemeColor
}

const statusOBJ: StatusType = {
  Approval: 'success',
  Pending: 'info',
  Rejected: 'error'
}
interface CellType {
  row: Column_BalanceHistoryROWTYPE
}

interface PickerProps {
  label?: string
  end: Date | null
  start: Date | null
}


const CustomInput = forwardRef((props: PickerProps, ref) => {
  if (!props.start) return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} />
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`
  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const BpayInfoComponent = () => {
  // ** State
  const handleEditHistory = (row: any) => {
    setHistory({...history, _id: row.id, })
    setOpen(true)
  }

  const defaultColumns: GridColDef[] = [

    {
      flex: 0.25,
      field: 'date',
      minWidth: 120,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.date ? format(new Date(row.date), "yyyy-MM-dd") : ''}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 120,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.valueDate ? format(new Date(row.valueDate), 'yyyy-MM-dd') : ''}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'accountbalance',
      minWidth: 200,
      headerName: 'VA Running Balance',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.accountbalance ? row.accountbalance.toFixed(2) : 0}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'remitting_party_name',
      minWidth: 300,
      headerName: 'remitting_party_name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.remitting_party_name}</Typography>
    },
    {
      flex: 0.25,
      field: 'va_account_name',
      minWidth: 300,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
    },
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
    {
      flex: 0.25,
      field: 'runningBalance',
      minWidth: 300,
      headerName: 'bank Provider Running Balance',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.runningBalance.toFixed(2)}</Typography>
    },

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
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.billing_id_name}</Typography>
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
      minWidth: 300,
      headerName: 'transaction_reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.transaction_reference}</Typography>
    },
    {
      flex: 0.25,
      field: 'customer_uetr',
      minWidth: 300,
      headerName: 'customer_uetr',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.customer_uetr}</Typography>
    },
    {
      flex: 0.25,
      field: 'transactionId',
      minWidth: 400,
      headerName: 'Transaction Id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.transactionId}</Typography>
    },
  ]
  //**export pdf and exel */
  const [open, setOpen] = useState<boolean>(false)
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)
  const [bankAccounts, setBankAccounts] = useState<any[]>([])
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [typeofTrxs, setTypeofTrxs] = useState<any[]>([])
  const [history, setHistory] = useState<any>({
    _id: '',
    accountbalance: 0,
    remitting_party_name: '',
    name: '',
    accountNumber: '',
    credit: 0,
    debit: 0,
    runningBalance: 0,
  })
  //search querys
  // ** States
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

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const rdata = await export_balancehistory(options[index], timezone)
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
  // ** State 

  const columns: GridColDef[] = [
    // {
    //   flex: 0.15,
    //   minWidth: 80,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => (
    //     <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //       <Tooltip placement='top' title='Edit History.'>
    //         <IconButton color='primary' onClick={() => handleEditHistory(row)}>
    //           <Icon icon='tabler:edit' />
    //         </IconButton>
    //       </Tooltip>
    //     </Box>
    //   )
    // },
    ...defaultColumns
  ]

  const handleInputVal = (event: any) => {
    setQuery({ ...query, [event.target.name]: event.target.value })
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
      typeof_transaction: ""
    })
  }

  const handleSubmit = async () => {
    setLoading(true)
    let param = {
      // _id: history._id,
      // accountbalance: history.accountbalance
    }
    const rdata = await update_accountbalance_history(history)
    if (rdata.status) {
      await getdata_pageload()
      toast.success('successfully updated account balance')
      setOpen(false)
      setLoading(false)
    }
  }

  const getdata_pageload = useCallback(async () => {
    setLoading(true)
    const rdata = await get_balancehistory({ pagination: paginationModel, query: { ...query, org_userid: query.org_userid?._id, va_accountid: query.va_accountid?.id, typeof_transaction: query.typeof_transaction?._id } })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }, [query, paginationModel])

  const init = useCallback(async () => {
    const rdata_ = await getAvailableDownload(IBAN_ass)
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
    init()
  }, [])

  useEffect(() => {
    getdata_pageload()
  }, [getdata_pageload])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Balance History
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5, pb: 0 }} container spacing={1}>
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
              </Grid>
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
                    if (e.which == 13) getdata_pageload()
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
                    if (e.which == 13) getdata_pageload()
                  }}
                  onChange={handleInputVal}
                  value={query.transaction_reference}
                  fullWidth
                  name='transaction_reference'
                  placeholder='transaction_reference'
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
              <Stack flexDirection={"row"} gap={1} >
                <Button variant='outlined' onClick={() => getdata_pageload()}>
                  Search
                </Button>
                <Button variant='outlined' onClick={resetHandle}>
                  Clear
                </Button>
              </Stack>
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
              rows={data.data}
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

      <Dialog fullWidth maxWidth="sm" onClose={() => { setOpen(false), setHistory({ ...history, accountbalance: 0 }) }} open={open}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>Update History</Typography>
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
                maxWidth: 450,
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column'
              }}
            >
              <CustomTextField
                fullWidth
                value={history.name}
                sx={{ mb: 4 }}
                label='Account Name'
                disabled
              />
              <CustomTextField
                fullWidth
                value={history.accountNumber}
                sx={{ mb: 4 }}
                label='Account Number'
                disabled
              />
              <CustomTextField
                fullWidth
                value={history.accountbalance}
                sx={{ mb: 4 }}
                label='VA Running Balance'
                type='number'
                onChange={(e) => setHistory({ ...history, accountbalance: e.target.value })}
              />
              <CustomTextField
                fullWidth
                value={history.remitting_party_name}
                sx={{ mb: 4 }}
                label='Remitting Party Name'
                onChange={(e) => setHistory({ ...history, remitting_party_name: e.target.value })}
              />
              <CustomTextField
                fullWidth
                value={history.credit}
                sx={{ mb: 4 }}
                label='Credit'
                type='number'
                inputProps={{ step: 0.01, min: 0 }}
                onChange={(e) => setHistory({ ...history, credit: e.target.value })}
              />
              <CustomTextField
                fullWidth
                value={history.debit}
                sx={{ mb: 4 }}
                label='Debit'
                type='number'
                inputProps={{ step: 0.01, min: 0 }}
                onChange={(e) => setHistory({ ...history, debit: e.target.value })}
              />
              <CustomTextField
                fullWidth
                value={history.runningBalance}
                sx={{ mb: 4 }}
                label='bank Provider Running Balance'
                type='number'
                inputProps={{ step: 0.01, min: 0 }}
                onChange={(e) => setHistory({ ...history, runningBalance: e.target.value })}
              />
              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button variant='contained' onClick={handleSubmit}>
                  Update Account Balance
                </Button>
                <Button
                  type='reset'
                  variant='tonal'
                  color='secondary'
                  onClick={() => {
                    // setHistory({ ...history, accountbalance: 0 })
                    setOpen(false);
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          </DialogContent>
        </DialogTitle>
      </Dialog>
    </>
  )
}

export default BpayInfoComponent
