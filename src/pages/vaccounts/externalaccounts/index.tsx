// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useContext, useEffect, useRef, useState } from 'react'
// ** MUI Imports
import {
  Box,
  Card,
  Grid,
  Button,
  Dialog,
  IconButton,
  Typography,
  DialogTitle,
  DialogContent,
  ButtonGroup,
  Popper,
  Grow,
  Paper,
  ClickAwayListener,
  MenuList,
  MenuItem,
  Tooltip,
  FormControlLabel,
  Switch
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import {
  delete_vaults_va,
  export_vaults_va,
  get_currencyList,
  get_org_users,
  get_vabankProvider_list,
  get_vaults_va,
  getAvailableDownload,
  update_vaults_va,
  updateBalance_vaults_va
} from 'src/_api'
import toast from 'react-hot-toast'
import { DialogActions, DialogContentText } from '@mui/material'
import { LoadingContext } from 'src/context/LoadingContext'
import CreateIVaccount from './createivaccount'
import { updateVAccountParams_va, VAccountColumnType_va, VAccountRowType_va } from 'src/_api/vaults_va/type'
import {
  apidomain,
  vaults_va_addaccount,
  vaults_va_export,
  getSelectValue
} from 'src/configs'
import dayjs from 'dayjs'
// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import CustomTextField from 'src/@core/components/mui/text-field'
import useClipboard from 'src/@core/hooks/useClipboard'

interface CellType {
  row: VAccountColumnType_va
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

const IbanVirtualAccount = () => {
  const clipboard = useClipboard()
  // ** State
  const { setLoading } = useContext(LoadingContext)
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [item, setItem] = useState<VAccountColumnType_va>({
    id: '',
    accountNumber: '',
    name: '',
    bank: '',
    swift: '',
    bankAddress: '',
    currency: '',
    groupType: '',
    customerType: '',
    bankBalance: null,
    AccountBalanceReconciliationStatus: '',
    VATYPE: '',
    bankpdcountry: '',
    bankpdname: '',
    orgemail: '',
    org_userid: '',
    bankpd_id: '',
    currency_id: '',
    orgid: '',
    balance: 0,
    last_balance: 0,
    updated_balance: 0,
    branch: '',
    correspondent_swift: '',
    correspondent_bank: '',
    status:false
  })

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  const [query, setQuery] = useState({
    VATYPE: 'external',
    customerType: 'all',
    accountNumber: '',
    name: '',
    bank: '',
    swift: '',
    currency: 'all',
    bankAddress: '',
    createdAtFrom: subMonths(new Date(), 1),
    createdAtTo: new Date(),
    AccountBalanceReconciliationStatus: 'all',
    orgid: 'all'
  })

  // ** State
  const [update, setUpdate] = useState<boolean>(false)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [isAddavailable, setIsAddavailable] = useState<boolean>(false)

  const [open, setOpen] = useState<boolean>(false)
  const [isDeposit, setIsDeposit] = useState<boolean>(false)
  const [amount, setAmount] = useState<number>(0)

  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [balanceopen, setBalanceopen] = useState<boolean>(false)
  const [accountdetailopen, setAccountdetailopen] = useState<boolean>(false)

  const AccountDetailToggle = () =>
    setAccountdetailopen(prev => {
      return !prev
    })

  const handleClose = () => setConfirmationopen(false)
  const handleBalanceToggle = () => setBalanceopen(!balanceopen)

  const resetHandle = async () => {
    setQuery({
      customerType: 'all',
      accountNumber: '',
      name: '',
      bank: '',
      swift: '',
      currency: 'all',
      bankAddress: '',
      createdAtFrom: subMonths(new Date(), 1),
      createdAtTo: new Date(),
      AccountBalanceReconciliationStatus: 'all',
      VATYPE: 'external',
      orgid: 'all'
    })
    setLoading(true)
    const rdata = await get_vaults_va({
      pagination: paginationModel,
      query: {
        customerType: '',
        accountNumber: '',
        name: '',
        bank: '',
        swift: '',
        currency: '',
        bankAddress: '',
        createdAtFrom: subMonths(new Date(), 1),
        createdAtTo: new Date(),
        AccountBalanceReconciliationStatus: '',
        VATYPE: 'external',
        orgid: ''
      }
    })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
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

  const handleInputVal = (event: any) => setQuery({ ...query, [event.target.name]: event.target.value })

  const handleEditPricing = (row: VAccountColumnType_va) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }

  const handleBalance = (row: VAccountColumnType_va, flag: boolean) => {
    setIsDeposit(flag)
    setItem(row)
    handleBalanceToggle()
  }

  const handleDelete = (row: VAccountColumnType_va) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_vaults_va({
      _id: item?.id,
      pagination: paginationModel,
      query: {
        ...query,
        customerType: getSelectValue(query.customerType),
        AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
        VATYPE: getSelectValue(query.VATYPE),
        currency: getSelectValue(query.currency),
        orgid: getSelectValue(query.orgid)
      }
    })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }

  const onBalanceChangeSubmit = async () => {
    if (amount < 0) {
      toast.error('Invalid amount.')
      return
    }
    handleBalanceToggle()
    setLoading(true)
    const rdata = await updateBalance_vaults_va({
      _id: item?.id,
      pagination: paginationModel,
      balance: isDeposit ? amount : amount * -1,
      query: {
        ...query,
        customerType: getSelectValue(query.customerType),
        AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
        VATYPE: getSelectValue(query.VATYPE),
        currency: getSelectValue(query.currency)
      }
    })
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully updated.')
      setData(rdata.data)
    } else {
      toast.error('error.')
    }
  }

  const defaultColumns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'remittance_code',
      minWidth: 180,
      headerName: 'Remittance Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.remittance_code}</Typography>
    },
    {
      flex: 0.2,
      field: 'remittance_apikey',
      minWidth: 180,
      headerName: 'Remittance API KEY',
      renderCell: ({ row }: CellType) => 
        <Typography sx={{ color: 'text.secondary',cursor:"pointer" }}  
          onClick={()=>{
            clipboard.copy(row.remittance_apikey);
            toast.success('Remittance API Key copied successfully.')
          }} >
          CLICK COPY
        </Typography>
    },
    {
      flex: 0.2,
      field: 'remittance_secretkey',
      minWidth: 250,
      headerName: 'Remittance Secret KEY',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary', cursor:"pointer" }} 
        onClick={() => {
          clipboard.copy(row.remittance_secretkey);
          toast.success('Remittance Secret Key copied successfully.')
        }}
        >CLICK COPY</Typography>
    },
    {
      flex: 0.2,
      field: 'accountNumber',
      minWidth: 180,
      headerName: 'Account Number',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            AccountDetailToggle()
            setItem(row)
          }}
        >
          {row.accountNumber}
        </Typography>
      )
    },
    {
      flex: 0.25,
      field: 'name',
      minWidth: 300,
      headerName: 'Account Name',
      renderCell: ({ row }: CellType) => (
        <Typography
          sx={{ color: 'text.secondary', cursor: 'pointer' }}
          onClick={() => {
            AccountDetailToggle()
            setItem(row)
          }}
        >
          {row.name}
        </Typography>
      )
    },
    {
      flex: 0.2,
      field: 'orgid',
      minWidth: 180,
      headerName: 'org Id',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.orgid}</Typography>
    },
    {
      flex: 0.2,
      field: 'TYPE',
      minWidth: 80,
      headerName: 'type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.VATYPE}</Typography>
    },
    {
      flex: 0.2,
      field: 'vaprovider',
      minWidth: 180,
      headerName: 'VA Provider',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankpdname}</Typography>
    },
    {
      flex: 0.2,
      field: 'vapcountry',
      minWidth: 180,
      headerName: 'VA Provider Country',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankpdcountry}</Typography>
    },

    {
      flex: 0.25,
      field: 'customerType',
      minWidth: 300,
      headerName: 'Customer Type',
      renderCell: ({ row }: CellType) => (
        <Tooltip title={row.customerType} placement='top'>
          <Typography sx={{ color: 'text.secondary' }}>{row.customerType}</Typography>
        </Tooltip>
      )
    },

    {
      flex: 0.25,
      field: 'bank',
      minWidth: 200,
      headerName: 'Bank Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bank}</Typography>
    },
    {
      flex: 0.25,
      field: 'branch',
      minWidth: 200,
      headerName: 'Branch Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.branch}</Typography>
    },
    {
      flex: 0.25,
      field: 'bankBalance',
      minWidth: 200,
      headerName: 'Bank Balance',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.bankBalance}</Typography>
    },
    {
      flex: 0.25,
      field: 'swift',
      minWidth: 120,
      headerName: 'Swift Code',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.swift}</Typography>
    },
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 120,
      headerName: 'Currency',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.currency}</Typography>
    },
    {
      flex: 0.3,
      field: 'bankAddress',
      minWidth: 300,
      headerName: 'Bank Address',
      renderCell: ({ row }: CellType) => {
        return (
          <>
            <Typography
              sx={{ color: 'text.secondary', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }}
            >
              {row.bankAddress}
            </Typography>
          </>
        )
      }
    },
    {
      flex: 0.3,
      field: 'createdAt',
      minWidth: 200,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{dayjs(row.createdAt).format('DD-MMM-YYYY hh:mm:ss')}</Typography>
      )
    }
  ]

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 200,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleEditPricing(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDelete(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>

          <Tooltip title={'Deposit'} placement='top'>
            <IconButton color='success' onClick={() => handleBalance(row, true)}>
              <Icon icon='tabler:report-money' />
            </IconButton>
          </Tooltip>
          <Tooltip title={'Withdrawal'} placement='top'>
            <IconButton color='warning' onClick={() => handleBalance(row, false)}>
              <Icon icon='tabler:creative-commons-nc' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
    {
      flex: 0.15,
      minWidth: 100,
      sortable: false,
      field: 'Status',
      headerName: 'Status',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Enable Or Disable.'>
            <FormControlLabel
              label=''
              control={<Switch checked={row.status} onChange={e => handleStatus(e, row)} />}
            />
          </Tooltip>
        </Box>
      )
    },
    ...defaultColumns
  ]
  const handleStatus = async (e: React.ChangeEvent<HTMLInputElement>, data: any) => {
    const param: updateVAccountParams_va = {
      pagination: paginationModel,
      params: {
        id:data.id,
        status: e.target.checked
      } as any,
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
  }
  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [VABankPDList, setVABankPDList] = useState<any[]>([])
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  // ** Ref
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_vaults_va(options[index])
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

  const init = async () => {
    setLoading(true)
    const tmp = {
      ...query,
      customerType: getSelectValue(query.customerType),
      AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
      VATYPE: getSelectValue(query.VATYPE),
      currency: getSelectValue(query.currency),
      orgid: getSelectValue(query.orgid)
    }
    const rdata = await get_vaults_va({ pagination: paginationModel, query: tmp })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }

  useEffect(() => {
    init()
  }, [paginationModel, query.createdAtTo])

  useEffect(() => {
    get_currencyList().then(cdata => {
      if (cdata.status) {
        setCurrencyList(cdata.data)
      }
    })
    getAvailableDownload(vaults_va_export).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
      }
    })
    getAvailableDownload(vaults_va_addaccount).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsAddavailable(true)
      } else {
      }
    })
    get_vabankProvider_list().then(cdata => {
      if (cdata.status) {
        setVABankPDList(cdata.data)
      }
    })
    get_org_users().then(cdata => {
      if (cdata.status) {
        setOrgUserList(cdata.data)
      }
    })
  }, [])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                External Accounts
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.orgid}
                  fullWidth
                  name='orgid'
                  placeholder='Currency'
                  select
                >
                  <MenuItem value='all'>
                    <em>Select Organization(all)</em>
                  </MenuItem>
                  {orgUserList.map((item: any, index: number) => (
                    <MenuItem key={index} value={item._id}>
                      {item.id} {item.username}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.accountNumber}
                  fullWidth
                  name='accountNumber'
                  placeholder='Account Number'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.name}
                  fullWidth
                  name='name'
                  placeholder='Account Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.currency}
                  fullWidth
                  name='currency'
                  placeholder='Currency'
                  select
                >
                  <MenuItem value='all'>
                    <em>Currency Type(all)</em>
                  </MenuItem>
                  {currencyList.map((item: any, index: number) => (
                    <MenuItem key={index} value={item._id}>
                      {item.label}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    startDate={query.createdAtFrom}
                    endDate={query.createdAtTo}
                    onChange={(dates: any) => {
                      const [start, end] = dates
                      setQuery({ ...query, createdAtFrom: start, createdAtTo: end })
                    }}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={<CustomInput start={query.createdAtFrom as Date} end={query.createdAtTo as Date} />}
                  />
                </DatePickerWrapper>
              </Grid>

              {/* {user?.groupType && (
                <Grid md={3} item>
                  <CustomTextField
                    onKeyPress={e => {
                      if (e.which == 13) init()
                    }}
                    onChange={handleInputVal}
                    value={query.customerType}
                    fullWidth
                    name='customerType'
                    placeholder='Customer Type'
                    select
                  >
                    <MenuItem value='all'>Customer Type(all)</MenuItem>
                    {ObjectGroupType[user.groupType].map((type: string, index: number) => (
                      <MenuItem value={type} key={index}>
                        {type}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>
              )}

              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.bank}
                  fullWidth
                  name='bank'
                  placeholder='Bank Name'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.swift}
                  fullWidth
                  name='swift'
                  placeholder='Swift Code'
                />
              </Grid>

              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.bankAddress}
                  fullWidth
                  name='bankAddress'
                  placeholder='Bank Address'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) init()
                  }}
                  onChange={handleInputVal}
                  value={query.AccountBalanceReconciliationStatus}
                  fullWidth
                  name='AccountBalanceReconciliationStatus'
                  placeholder='Account Balance Reconciliation Status'
                  select
                >
                  <MenuItem value='all'>
                    <em>Account Balance Reconciliation Status(all)</em>
                  </MenuItem>
                  {AccountBalanceReconciliationStatusList.map((item: any, index: number) => (
                    <MenuItem key={index} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid> */}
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
              {isAddavailable && (
                <Button
                  sx={{ mb: 2 }}
                  variant='contained'
                  onClick={() => {
                    handleDialogToggle()
                    setUpdate(false)
                  }}
                >
                  Add External account
                </Button>
              )}
              <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => init()}>
                Search
              </Button>
              <Button sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }} variant='outlined' onClick={resetHandle}>
                Clear
              </Button>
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
            <DataGrid
              autoHeight
              rows={data.data}
              columns={isAddavailable ? columns : columns.splice(1, columns.length - 1)}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box sx={{ mb: 4 }}>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>

      <CreateIVaccount
        setData={setData}
        item={item}
        paginationModel={paginationModel}
        update={update}
        handleDialogToggle={handleDialogToggle}
        open={open}
        currencyList={currencyList}
        orgUserList={orgUserList}
        VABankPDList={VABankPDList}
        query={query}
      />
      <Dialog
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
      </Dialog>

      <Dialog
        open={balanceopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleBalanceToggle()
          }
        }}
        fullWidth
        maxWidth='md'
      >
        <DialogTitle id='alert-dialog-title'>{isDeposit ? 'Deposit' : 'Withdraw'} Balance</DialogTitle>
        <DialogContent>
          <CustomTextField
            fullWidth
            value={amount}
            sx={{ mb: 4 }}
            label='Amount'
            type='number'
            onChange={(e: any) => setAmount(e.target.value)}
            placeholder='Amount'
          />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleBalanceToggle}>
            Disagree
          </Button>
          <Button color='success' onClick={onBalanceChangeSubmit}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={accountdetailopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        maxWidth='md'
        fullWidth
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            AccountDetailToggle()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Account Detail</DialogTitle>
        <DialogContent>
          <CustomTextField fullWidth value={item.accountNumber} sx={{ mb: 4 }} label='Account Number' disabled />
          <CustomTextField fullWidth value={item.name} sx={{ mb: 4 }} label='Account Name' disabled />
          <CustomTextField fullWidth value={item.currency} sx={{ mb: 4 }} label='Currency' disabled />
          <CustomTextField fullWidth value={item.bank} sx={{ mb: 4 }} label='Bank Name' disabled />
          <CustomTextField fullWidth value={item.branch} sx={{ mb: 4 }} label='Branch Name' disabled />
          <CustomTextField fullWidth value={item.swift} sx={{ mb: 4 }} label='Swift Code' disabled />
          <CustomTextField fullWidth value={item.bankAddress} sx={{ mb: 4 }} label='Bank Address' disabled />
          <CustomTextField fullWidth value={item.correspondent_bank} sx={{ mb: 4 }} label='Correspondent Bank' disabled />
          <CustomTextField fullWidth value={item.correspondent_swift} sx={{ mb: 4 }} label='Correspondent Swift Address' disabled />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='success' onClick={() => clipboard.copy(`
Account Number:${item.accountNumber}
Account Name:${item.name}
Currency:${item.currency}
Bank Name:${item.bank}
Branch Name:${item.branch}
Swift Code:${item.swift}
Bank Address:${item.bankAddress}
Correspondent Bank:${item.correspondent_bank}
Correspondent Swift Address:${item.correspondent_swift}`)}>
            Copy
          </Button>
          <Button color='error' onClick={AccountDetailToggle}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default IbanVirtualAccount
