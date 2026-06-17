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
  Tooltip
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import { delete_vaults_va, export_vaults_va, get_currencyList, get_vaults_va, getAvailableDownload } from 'src/_api'
import toast from 'react-hot-toast'
import { DialogActions, DialogContentText } from '@mui/material'
import { LoadingContext } from 'src/context/LoadingContext'
import CreateIVaccount from './createivaccount'
import { VAccountRowType_va } from 'src/_api/vaults_va/type'
import {
  apidomain,
  ObjectGroupType,
  vaults_va_addaccount,
  AccountBalanceReconciliationStatusList,
  vaults_va_export,
  client_iban_export,
  getSelectValue
} from 'src/configs'
import dayjs from 'dayjs'
// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import CustomTextField from 'src/@core/components/mui/text-field'
import { useAuth } from 'src/hooks/useAuth'

interface CellType {
  row: VAccountRowType_va
}

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

const IbanVirtualAccount = () => {
  const { user } = useAuth()
  // ** State
  const { setLoading } = useContext(LoadingContext)
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [item, setItem] = useState<VAccountRowType_va>({
    id: '',
    accountNumber: '',
    name: '',
    currency: {},
    groupType: '',
    customerType: '',
    // bankBalance: null,
    AccountBalanceReconciliationStatus: '',
    VATYPE: '',
    org_userid: '',
    bankpd_id: '',
  
  })

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`
    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  const [query, setQuery] = useState({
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
    VATYPE: 'all'
  })

  // ** State
  const [update, setUpdate] = useState<boolean>(false)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const [isAddavailable, setIsAddavailable] = useState<boolean>(false)

  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)
  const [isOpen, setIsOpen] = useState(false)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClose = () => setConfirmationopen(false)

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
      VATYPE: 'all'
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
        VATYPE: '',
        orgid: "",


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

  const handleEditPricing = (row: VAccountRowType_va) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }

  const handleDelete = (row: VAccountRowType_va) => {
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
        orgid: "",
      }
    })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }

  const defaultColumns: GridColDef[] = [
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
      flex: 0.2,
      field: 'accountNumber',
      minWidth: 180,
      headerName: 'Account Number',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.accountNumber}</Typography>
    },
    {
      flex: 0.2,
      field: 'AccountBalanceReconciliationStatus',
      minWidth: 400,
      headerName: 'Account Balance Reconciliation Status',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row?.AccountBalanceReconciliationStatus}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'name',
      minWidth: 500,
      headerName: 'Holder Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.name}</Typography>
    },
   
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 120,
      headerName: 'Currency',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row?.currency?.currency}</Typography>
      )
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
    // {
    //   flex: 0.15,
    //   minWidth: 100,
    //   sortable: false,
    //   field: 'actions',
    //   headerName: 'Actions',
    //   renderCell: ({ row }: CellType) => (
    //     <Box sx={{ display: 'flex', alignItems: 'center' }}>
    //       <IconButton onClick={() => handleEditPricing(row)}>
    //         <Icon icon='tabler:edit' />
    //       </IconButton>
    //       <IconButton color='error' onClick={() => handleDelete(row)}>
    //         <Icon icon='tabler:trash' />
    //       </IconButton>
    //     </Box>
    //   )
    // },
    ...defaultColumns
  ]

  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const [currencyList, setCurrencyList] = useState<any[]>([])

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

    const rdata = await get_vaults_va({
      pagination: paginationModel,
      query: {
        ...query,
        customerType: getSelectValue(query.customerType),
        AccountBalanceReconciliationStatus: getSelectValue(query.AccountBalanceReconciliationStatus),
        VATYPE: getSelectValue(query.VATYPE),
        currency: getSelectValue(query.currency),
        orgid: "",

      }
    })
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
    getAvailableDownload(client_iban_export).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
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
                Customer International Bank Account Number
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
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
              {user?.groupType && (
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
                  placeholder='Holder Name'
                />
              </Grid>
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
              columns={columns}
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
    </>
  )
}

export default IbanVirtualAccount
