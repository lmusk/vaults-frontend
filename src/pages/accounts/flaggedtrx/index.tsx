// ** React Imports
import { ChangeEvent, forwardRef, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import {
  ButtonGroup,
  ClickAwayListener,
  DialogActions,
  DialogContentText,
  Grow,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Tooltip
} from '@mui/material'

import toast from 'react-hot-toast'
import CustomChip from 'src/@core/components/mui/chip'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
// ** actions
import {
  getAvailableDownload,
  get_all_dashboard_vaccounts_va,
  get_currencyList,
  get_flaggedstatement_client
} from 'src/_api'
import { apidomain, IBAN_ass, isSuperAdmin, FlaggedStatus } from 'src/configs'
import { useAuth, useLoading } from 'src/hooks/useAuth'
// ** Third Party Imports
import format from 'date-fns/format'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import {
  create_flaggedTransaction,
  delete_flaggedTransaction,
  get_flaggedTransaction,
  update_flaggedTransaction,
  export_flaggedTransaction
} from 'src/_api/accountmanage/flaggedtrx'
import { Column_FlaggedTransactionROWTYPE, FlaggedTransactionROWTYPE } from 'src/_api/accountmanage/flaggedtrx/type'
import { ThemeColor } from 'src/@core/layouts/types'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

interface QueryType {
  createdAt: {
    start: Date | null
    end: Date | null
  }
  clientLedger: any
  status: string
  currency: any
  total_amount: number
  from: any
}

const schema = yup.object().shape({
  currency: yup.object().required('Currency is required'),
  total_amount: yup.number().required('Amount is required'),
  from: yup.object().required('Client Name is required'),
  status: yup.string().required('Status is required'),
  clientLedger: yup.object().required('UETR / Reference ID is required')
})

const defaultValues: FlaggedTransactionROWTYPE = {
  currency: '',
  from: '',
  clientLedger: '',
  total_amount: 0,
  status: ''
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
  row: Column_FlaggedTransactionROWTYPE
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
  const { user } = useAuth()
  // ** State
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'UETR / Reference ID',
      minWidth: 300,
      headerName: 'UETR / Reference ID',
      renderCell: ({ row }: CellType) => <>{row.clientLedger?.uetrReference}</>
    },
    {
      flex: 0.25,
      field: 'Client Name',
      minWidth: 300,
      headerName: 'Client Name',
      renderCell: ({ row }: CellType) => <>{row.from?.name}</>
    },
    {
      flex: 0.25,
      field: 'Client VA',
      minWidth: 200,
      headerName: 'Client VA',
      renderCell: ({ row }: CellType) => <>{row.from?.accountNumber}</>
    },
    {
      flex: 0.25,
      field: 'total_amount',
      minWidth: 200,
      headerName: 'Total Amount',
      renderCell: ({ row }: CellType) => <>{row.total_amount}</>
    },
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 130,
      headerName: 'Currency',
      renderCell: ({ row }: CellType) => <>{row.currency?.currency}</>
    },
    
    {
      flex: 0.25,
      field: 'status',
      minWidth: 250,
      headerName: 'status',
      renderCell: ({ row }: CellType) => (
        <>
          <CustomChip
            rounded
            skin='light'
            size='small'
            label={row.status}
            color={statusOBJ[row.status]}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
          />
        </>
      )
    },
    {
      flex: 0.25,
      field: 'createdAt',
      minWidth: 200,
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => row?.createdAt?.toString().split('.')[0]
    },
    {
      flex: 0.25,
      field: 'updatedAt',
      minWidth: 200,
      headerName: 'Updated At',
      renderCell: ({ row }: CellType) => row?.updatedAt?.toString().split('.')[0]
    }
  ]
  //**export pdf and exel */
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)
  const [vaultsVaAccountList, setVaultsVaAccountList] = useState<any[]>([])
  const [clientLedgerList, setClientLedgerList] = useState<any[]>([])
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClose = () => setConfirmationopen(false)

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [item, setItem] = useState<Column_FlaggedTransactionROWTYPE>({
    from: '',
    currency: '',
    clientLedger: '',
    status: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    id: '',
    total_amount: 0
  })
  const [isUpdate, setIsUpdate] = useState<boolean>(false)
  //search querys
  // ** States
  const [query, setQuery] = useState<QueryType>({
    createdAt: {
      start: null,
      end: null
    },
    currency: null,
    total_amount: 0,
    clientLedger: null,
    status: '',
    from: null
  })

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_flaggedTransaction(options[index])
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
  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const handleEditPermission = (row: Column_FlaggedTransactionROWTYPE) => {
    setIsUpdate(true)
    setItem(row)
    setOpen(true)
    setValue('from', row.from)
    setValue('status', row.status)
    setValue('clientLedger', row.clientLedger)
    setValue('total_amount', row.total_amount)
    setValue('currency', {
      label: row.currency?.currency,
      value: row.currency?._id,
      _id: row.currency?._id
    } as any)
  }

  const handleAddBtn = () => {
    setValue('from', '')
    setValue('total_amount', 0)
    setValue('currency', '')
    setValue('status', '')
    setValue('clientLedger', '')
    setIsUpdate(false)
    setOpen(true)
  }

  const onSubmit = async (row: FlaggedTransactionROWTYPE) => {
    if (row.total_amount <= 0) {
      return toast.error('Amount must be greater than zero.')
    }
    const row_ = row as Column_FlaggedTransactionROWTYPE
    setLoading(true)
    let param = {
      from: row_.from?.id,
      total_amount: row_.total_amount,
      status: row_.status,
      currency: row_.currency?.value,
      clientLedger: row_.clientLedger?.id
    }
    let rdata: any
    if (isUpdate) {
      rdata = await update_flaggedTransaction({
        pagination: paginationModel,
        params: { ...param, id: item?.id }
      })
    } else {
      rdata = await create_flaggedTransaction({
        pagination: paginationModel,
        params: param
      })
    }
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully updated.')
      setData(rdata.data)
    }
    handleDialogToggle()
    reset()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleEditPermission(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton onClick={() => handleDelete(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },

    ...defaultColumns
  ]
  const handleDelete = (row: Column_FlaggedTransactionROWTYPE) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    setLoading(true)
    const rdata = await delete_flaggedTransaction({ _id: item?.id, pagination: paginationModel })
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }
  const handleInputVal = (event: any) => {
    setQuery({ ...query, [event.target.name]: event.target.value })
  }

  const getdata_pageload = useCallback(async () => {
    setLoading(true)
    const query_ = {
      createdAt: query.createdAt,
      status: query.status,
      currency: query.currency?.value,
      clientLedger: query.clientLedger?.id,
      from: query.from?.id,
      total_amount: query.total_amount
    }
    const rdata = await get_flaggedTransaction({ pagination: paginationModel, query: query_ })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }, [query, paginationModel])

  const resetSearch = async () => {
    setQuery({
      createdAt: {
        start: null,
        end: null
      },
      from: null,
      total_amount: 0,
      currency: null,
      clientLedger: '',
      status: ''
    })
  }

  const init = useCallback(async () => {
    const rdata_ = await getAvailableDownload(IBAN_ass)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }

    const cdata = await get_currencyList()
    if (cdata.status) {
      setCurrencyList(cdata.data)
    }
    const vaults_va = await get_all_dashboard_vaccounts_va()
    if (vaults_va.status) {
      setVaultsVaAccountList(vaults_va.data)
    }
    const ledgerRdata = await get_flaggedstatement_client()
    if (ledgerRdata.status) {
      setClientLedgerList(ledgerRdata.data)
    }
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
                Flagged Transactions
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <Grid container padding={3} spacing={3}>
              <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id={'date-range-picker'}
                    selected={query.createdAt.start}
                    startDate={query.createdAt.start}
                    endDate={query.createdAt.end}
                    onChange={([start, end]: any) => setQuery({ ...query, createdAt: { start, end } })}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={
                      <CustomInput label={'Created At'} start={query.createdAt.start} end={query.createdAt.end} />
                    }
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  placeholder='From'
                  options={vaultsVaAccountList}
                  value={query.from}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'from', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.accountNumber || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      label='From'
                      placeholder='From'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={option.accountNumber} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  placeholder='Currency'
                  options={currencyList}
                  value={query.currency}
                  isOptionEqualToValue={(option, value) => option.value === value.value}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'currency', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.label || ''}
                  renderInput={params => <CustomTextField {...params} label='Currency' placeholder='Currency' />}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.value} key={option.value}>
                      <ListItemText primary={option.label} />
                    </ListItem>
                  )}
                />
              </Grid>

              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  placeholder='Status'
                  options={FlaggedStatus}
                  value={query.status}
                  isOptionEqualToValue={(option, value) => option === value}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'status', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option || ''}
                  renderInput={params => <CustomTextField {...params} label='Status' placeholder='Status' />}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option} key={option}>
                      <ListItemText primary={option} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  placeholder='UETR Reference'
                  options={clientLedgerList}
                  value={query.clientLedger}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'clientLedger', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.uetrReference || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      label='UETR Reference'
                      placeholder='UETR Reference'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={option.uetrReference} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  fullWidth
                  value={query.total_amount}
                  type='number'
                  name='total_amount'
                  sx={{ mb: 4 }}
                  label='Total Amount'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid md={2} item display='flex' alignItems='center' justifyContent={'space-between'}>
                <Button variant='outlined' onClick={() => getdata_pageload()}>
                  Search
                </Button>
                <Button variant='outlined' onClick={() => resetSearch()}>
                  Clear
                </Button>
              </Grid>
            </Grid>
            <Grid
              container
              display={'flex'}
              justifyContent={'space-between'}
              gap={'1'}
              padding={'0.5rem'}
              alignItems={'center'}
            >
              <Grid item sx={{ pl: 2 }} md={1}>
                <Button size='small' variant='contained' onClick={() => handleAddBtn()}>
                  Add
                </Button>
              </Grid>

              <Grid item md={2} pr={3}>
                {isexportavailable ? (
                  <ButtonGroup
                    size='small'
                    sx={{ float: 'right' }}
                    variant='contained'
                    ref={anchorRef}
                    aria-label='split button'
                  >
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
              </Grid>
            </Grid>
            <DataGrid
              rowHeight={100}
              autoHeight
              rows={data.data}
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
            {isUpdate ? 'Update ' : 'Add '} Accountstatement Flagged Transactions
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
              // maxWidth: 360,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form style={{ width: '100%' }} onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='clientLedger'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='UETR Reference'
                    options={clientLedgerList}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.uetrReference || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='UETR Reference'
                        placeholder='UETR Reference'
                        error={Boolean(errors['clientLedger'])}
                        {...(errors['clientLedger'] && {
                          helperText: errors['clientLedger']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.id}>
                        <ListItemText primary={option.uetrReference} />
                      </ListItem>
                    )}
                  />
                )}
              />
              <Controller
                name='from'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='Client Name and Va'
                    options={vaultsVaAccountList}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.accountNumber  || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='Client Name and Va'
                        placeholder='Client Name and Va'
                        error={Boolean(errors['from'])}
                        {...(errors['from'] && {
                          helperText: errors['from']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.id}>
                        <ListItemText primary={option.accountNumber + ',' + option.name} />
                      </ListItem>
                    )}
                  />
                )}
              />

              <Controller
                name='currency'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='currency'
                    options={currencyList}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.label || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='currency'
                        placeholder='currency'
                        error={Boolean(errors['currency'])}
                        {...(errors['currency'] && {
                          helperText: errors['currency']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.value}>
                        <ListItemText primary={option.label} />
                      </ListItem>
                    )}
                  />
                )}
              />
              <Controller
                name='status'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='STATUS'
                    options={FlaggedStatus}
                    value={value}
                    isOptionEqualToValue={(option, value) => option === value}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='STATUS'
                        placeholder='STATUS'
                        error={Boolean(errors['status'])}
                        {...(errors['status'] && {
                          helperText: errors['status']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option} key={option}>
                        <ListItemText primary={option} />
                      </ListItem>
                    )}
                  />
                )}
              />
              <Controller
                name='total_amount'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Total Amount'
                    type='number'
                    onChange={onChange}
                    error={Boolean(errors.total_amount)}
                    {...(errors.total_amount && { helperText: errors.total_amount.message })}
                  />
                )}
              />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {!isUpdate ? 'Add' : 'Update'}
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

export default BpayInfoComponent
