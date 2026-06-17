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
  get_cross_border_bank_list,
  get_currencyList
} from 'src/_api'
import { apidomain, IBAN_ass, isSuperAdmin, POBOSTATUS } from 'src/configs'
import { useAuth, useLoading } from 'src/hooks/useAuth'
// ** Third Party Imports
import format from 'date-fns/format'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import CustomAutocomplete from 'src/@core/components/mui/autocomplete'
import { AccountPOBOTYPE, Column_AccountPOBOTYPE } from 'src/types/apps/account_pobo'
import {
  create_statementpobo,
  delete_statementpobo,
  get_statementpobo,
  update_statementpobo,
  upload_statementpobo,
  export_statementpobo
} from 'src/_api/accountmanage/statementsPobo'
import { AccountPOBOROWTYPE } from 'src/_api/accountmanage/statementsPobo/type'
import { ThemeColor } from 'src/@core/layouts/types'
import FileUploaderRestrictions from 'src/pages/kycmanager/uploadComponent/uploadcomponent'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

interface QueryType {
  createdAt: {
    start: Date | null
    end: Date | null
  },
  from :any
  to: any
  currency: any
  amount: number
  purpose_transfer: string
  uetr_reference_id: string
  status: string
}

const schema = yup.object().shape({
  from: yup.object().required('From is required'),
  to: yup.object().required('To is required'),
  amount: yup.number().required('Amount is required'),
  currency: yup.object().required('Currency is required'),
  purpose_transfer: yup.string().required('Purpose of Transfer / Additional Notes is required'),
  uetr_reference_id: yup.string().required('UETR / Reference ID is required')
})

const defaultValues: AccountPOBOTYPE = {
  from: '',
  to: '',
  amount: 0,
  currency: '',
  purpose_transfer: '',
  uetr_reference_id: ''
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
  row: Column_AccountPOBOTYPE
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
      field: 'requestedby',
      minWidth: 200,
      headerName: 'Requested By',
      renderCell: ({ row }: CellType) => <>{row.request_user?.email}</>
    },
    {
      flex: 0.25,
      field: 'from',
      minWidth: 200,
      headerName: 'FROM',
      renderCell: ({ row }: CellType) => <>{row.from?.accountNumber}</>
    },
    {
      flex: 0.25,
      field: 'to',
      minWidth: 200,
      headerName: 'TO',
      renderCell: ({ row }: CellType) => <>{row.to?.account_number}</>
    },
    {
      flex: 0.25,
      field: 'amount',
      minWidth: 100,
      headerName: 'Amount',
      renderCell: ({ row }: CellType) => <>{row.amount}</>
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
      field: 'Purpose of Transfer / Additional Notes',
      minWidth: 400,
      headerName: 'Purpose of Transfer / Additional Notes',
      renderCell: ({ row }: CellType) => <>{row.purpose_transfer}</>
    },

    {
      flex: 0.25,
      field: 'UETR / Reference ID',
      minWidth: 250,
      headerName: 'UETR / Reference ID',
      renderCell: ({ row }: CellType) => <>{row.uetr_reference_id}</>
    },
    {
      flex: 0.25,
      field: 'status',
      minWidth: 150,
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
            onClick={() => {
              handleToggleStatus()
              setItem(row)
            }}
          />
        </>
      )
    },
    {
      flex: 0.25,
      field: 'Approved By',
      minWidth: 200,
      headerName: 'Approved By',
      renderCell: ({ row }: CellType) => <>{row.approval_user?.email}</>
    },
    {
      flex: 0.25,
      field: 'createdAt',
      minWidth: 200,
      headerName: 'Request Created At',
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
  const [crossBorderBank, setCrossBorderBank] = useState<any[]>([])
  const [vaultsVaAccountList, setVaultsVaAccountList] = useState<any[]>([])
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [statusopen, setStatusopen] = useState<boolean>(false)

  const handleClose = () => setConfirmationopen(false)
  const handleToggleStatus = () => setStatusopen(prevOpen => !prevOpen)
  const [file, setFile] = useState<File[]>([])
  const [modelKeyName, setModelKeyName] = useState<string>('')

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [item, setItem] = useState<Column_AccountPOBOTYPE>({
    from: '',
    to: '',
    amount: 0,
    currency: '',
    purpose_transfer: '',
    uetr_reference_id: '',
    status: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    id: ''
  })
  const [isUpdate, setIsUpdate] = useState<boolean>(false)
  //search querys
  // ** States
  const [query, setQuery] = useState<QueryType>({
    createdAt: {
      start: null,
      end: null
    },
    from: null,
    to: null,
    currency: null,
    amount: 0,
    purpose_transfer: "",
    uetr_reference_id: "",
    status: ""
  })

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_statementpobo(options[index])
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

  const downloadTemplate = async (key: string) => {
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${key}`
    let e: any = window.document.createEvent('MouseEvents')
    e.initMouseEvent('click', true, true)
    a.dispatchEvent(e)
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
  const [uploadopen, setUploadOpen] = useState<boolean>(false)
  const handleUploadDialogToggle = () => setUploadOpen(!uploadopen)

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

  const handleEditPermission = (row: Column_AccountPOBOTYPE) => {
    setIsUpdate(true)
    setItem(row)
    setOpen(true)
    setValue('from', row.from)
    setValue('to', row.to)
    setValue('amount', row.amount)
    setValue('currency', {
      label: row.currency?.currency,
      value: row.currency?._id,
      _id: row.currency?._id
    } as any)
    setValue('purpose_transfer', row.purpose_transfer)
    setValue('uetr_reference_id', row.uetr_reference_id)
  }

  const handleAddBtn = () => {
    setValue('from', '')
    setValue('to', '')
    setValue('amount', 0)
    setValue('currency', '')
    setValue('uetr_reference_id', '')
    setValue('purpose_transfer', '')
    setIsUpdate(false)
    setOpen(true)
  }

  const onSubmit = async (row: AccountPOBOROWTYPE) => {
    if (row.amount <= 0) {
      return toast.error('Amount must be greater than zero.')
    }
    const row_ = row as Column_AccountPOBOTYPE
    setLoading(true)
    let param = {
      from: row_.from?.id,
      to: row_.to?.id,
      amount: row_.amount,
      currency: row_.currency?.value,
      purpose_transfer: row_.purpose_transfer,
      uetr_reference_id: row_.uetr_reference_id
    }
    let rdata: any
    if (isUpdate) {
      rdata = await update_statementpobo({
        pagination: paginationModel,
        params: { ...param, id: item?.id }
      })
    } else {
      rdata = await create_statementpobo({
        pagination: paginationModel,
        params: { ...param }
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

  const onStatusUpdateSubmit = async () => {
    setLoading(true)
    let param = {
      status: item.status,
      from: item.from?.id,
      to: item.to?.id,
      amount: item.amount,
      currency: item.currency?.id,
      purpose_transfer: item.purpose_transfer,
      uetr_reference_id: item.uetr_reference_id
    }
    let rdata = await update_statementpobo({
      pagination: paginationModel,
      params: { ...param, id: item?.id }
    })
    setLoading(false)
    if (rdata.status) {
      toast.success('successfully updated.')
      setData(rdata.data)
    }
    handleToggleStatus()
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
          {isSuperAdmin(user?.permissionId?._id) ? (
            <IconButton onClick={() => handleDelete(row)}>
              <Icon icon='tabler:trash' />
            </IconButton>
          ) : null}
        </Box>
      )
    },
    {
      flex: 0.15,
      minWidth: 300,
      sortable: false,
      field: 'uploaddoc',
      headerName: 'Upload Document',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ButtonGroup size='small' orientation='vertical' variant='outlined'>
            <Tooltip placement='bottom' title='Click here to upload.'>
              <Button
                onClick={() => {
                  handleUploadDialogToggle()
                  setModelKeyName('formb2b')
                  setItem(row)
                }}
              >
                Form B2B
              </Button>
            </Tooltip>
            <Tooltip placement='bottom' title='Click here to upload.'>
              <Button
                onClick={() => {
                  handleUploadDialogToggle()
                  setModelKeyName('underlyingdoc')
                  setItem(row)
                }}
              >
                Underlying doc
              </Button>
            </Tooltip>
            <Tooltip placement='bottom' title='Click here to upload.'>
              <Button
                onClick={() => {
                  handleUploadDialogToggle()
                  setModelKeyName('powerofattorney')
                  setItem(row)
                }}
              >
                Power of Attorney
              </Button>
            </Tooltip>
          </ButtonGroup>
          <ButtonGroup size='small' orientation='vertical' variant='outlined'>
            <Tooltip placement='bottom' title='Click here to download.'>
              <Button
                disabled={!(row.document && row.document.formb2b)}
                onClick={() => downloadTemplate(row.document?.formb2b)}
              >
                download
              </Button>
            </Tooltip>
            <Tooltip placement='bottom' title='Click here to download.'>
              <Button
                disabled={!(row.document && row.document.underlyingdoc)}
                onClick={() => downloadTemplate(row.document?.underlyingdoc)}
              >
                download
              </Button>
            </Tooltip>
            <Tooltip placement='bottom' title='Click here to download.'>
              <Button
                disabled={!(row.document && row.document.powerofattorney)}
                onClick={() => downloadTemplate(row.document?.powerofattorney)}
              >
                download
              </Button>
            </Tooltip>
          </ButtonGroup>
        </Box>
      )
    },
    ...defaultColumns
  ]
  const handleDelete = (row: Column_AccountPOBOTYPE) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    setLoading(true)
    const rdata = await delete_statementpobo({ _id: item?.id, pagination: paginationModel })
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

  const handleUploading = async () => {
    if (!file || !file?.length) return
    let param: any = new FormData()
    param.append('file', file[0])
    param.append('modelKeyName', modelKeyName)
    param.append('id', item.id)
    setLoading(true)
    const { data: rdata } = await upload_statementpobo(param)
    setLoading(false)
    if (rdata.status) {
      toast.success('Successfully uploaded.')
      getdata_pageload()
      setFile([])
      setUploadOpen(false)
    } else {
      toast.error('Failed to upload.')
    }
  }

  const getdata_pageload = useCallback(async () => {
    setLoading(true)
    const query_ = {
      createdAt: query.createdAt,
      status: query.status,
      uetr_reference_id: query.uetr_reference_id,
      purpose_transfer: query.purpose_transfer,
      currency: query.currency?.value,
      to: query.to?.id,
      from: query.from?.id,
      amount: query.amount,
    }
    const rdata = await get_statementpobo({ pagination: paginationModel, query: query_ })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
  }, [query, paginationModel])

  const resetSearch = async () => {
    const rdata = await get_statementpobo({
      pagination: paginationModel,
      query: {}
    })
    if (rdata.status) {
      setData(rdata.data)
    }
    setLoading(false)
    setQuery({
      createdAt: {
        start: null,
        end: null
      },
      to: null,
      from : null,
      amount:0,
      currency: null,
      purpose_transfer: "",
      uetr_reference_id: "",
      status:""
    })
  }

  const init = useCallback(async () => {
    const rdata_ = await getAvailableDownload(IBAN_ass)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }

    const client_va = await get_cross_border_bank_list()
    if (client_va.status) {
      setCrossBorderBank(client_va.data)
    }

    const vaults_va = await get_all_dashboard_vaccounts_va()
    if (vaults_va.status) {
      setVaultsVaAccountList(vaults_va.data)
    }

    const cdata = await get_currencyList()
    if (cdata.status) {
      setCurrencyList(cdata.data)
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
                Account Statement POBO
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography fontWeight={'bold'}>1. Deposit in USD, Cut-Off Time (COT):</Typography>
          <Typography paddingLeft={'1rem'}>
            <p>
            - The COT for USD deposits is 1:00 PM local time. 
            </p>
            <p>
              - The funds must be received by RPM before 1:00 PM. If the
              funds are received after 1:00 PM, the transaction will be processed the next business day (H+1).
            </p>
          </Typography>
          <Typography fontWeight={'bold'}>2. Deposit in IDR, Cut-Off Time (COT):</Typography>
          <Typography paddingLeft={'1rem'}>
            <p>
            {'- Amount <USD 3M COT is 05:00 PM local time.'}
            </p>
            <p>
            {
              '- Amount >USD 3M COT is 2:30 PM local time. If the funds are received by RPM before 2:30 PM, the transaction will be processed on the same day. If received after 2:30 PM, the transaction will be processed the next business day (H+1)'
            }
            </p>
            </Typography>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid container padding={3} gap={2}>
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
                  placeholder='To'
                  options={crossBorderBank}
                  value={query.to}
                  isOptionEqualToValue={(option, value) => option.id === value.id}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'to', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option.account_number || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      label='To'
                      placeholder='To'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.id} key={option.id}>
                      <ListItemText primary={option.account_number} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={2} item>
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
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      label='Currency'
                      placeholder='Currency'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option.value} key={option.value}>
                      <ListItemText primary={option.label} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={2} item>
                <CustomAutocomplete
                  autoHighlight
                  sx={{ mb: 4 }}
                  placeholder='Status'
                  options={POBOSTATUS}
                  value={query.status}
                  isOptionEqualToValue={(option, value) => option === value}
                  onChange={(e, data) => {
                    handleInputVal({ target: { name: 'status', value: data } })
                  }}
                  ListboxComponent={List}
                  getOptionLabel={option => option || ''}
                  renderInput={params => (
                    <CustomTextField
                      {...params}
                      label='Status'
                      placeholder='Status'
                    />
                  )}
                  renderOption={(props, option) => (
                    <ListItem {...props} value={option} key={option}>
                      <ListItemText primary={option} />
                    </ListItem>
                  )}
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  fullWidth
                  value={query.purpose_transfer}
                  name='purpose_transfer'
                  sx={{ mb: 4 }}
                  label='Purpose of Transfer / Additional Notes'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  fullWidth
                  value={query.uetr_reference_id}
                  name='uetr_reference_id'
                  sx={{ mb: 4 }}
                  label='UETR / Reference ID'
                  onChange={handleInputVal}
                />
              </Grid>
              <Grid md={2} item>
                <CustomTextField
                  fullWidth
                  value={query.amount}
                  type='number'
                  name='amount'
                  sx={{ mb: 4 }}
                  label='Amount'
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
              <Grid item md={4} pr={3}>
                <Typography fontWeight={'bold'}>Template Download</Typography>
                <ButtonGroup size='small' variant='outlined'>
                  <Button onClick={() => downloadTemplate('Form B2B Template.pdf')}>Form B2B</Button>
                  <Button onClick={() => downloadTemplate('Invoice_Template.docx')}>Underlying doc</Button>
                  <Button onClick={() => downloadTemplate('Power of Attorney Template.pdf')}>Power of Attorney</Button>
                </ButtonGroup>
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
            {isUpdate ? 'Update ' : 'Add '} Accountstatement POBO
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
                name='from'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='FROM'
                    options={vaultsVaAccountList}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.accountNumber || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='FROM'
                        placeholder='FROM'
                        error={Boolean(errors['from'])}
                        {...(errors['from'] && {
                          helperText: errors['from']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.id}>
                        <ListItemText primary={option.accountNumber} />
                      </ListItem>
                    )}
                  />
                )}
              />
              <Controller
                name='to'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomAutocomplete
                    autoHighlight
                    sx={{ mb: 4 }}
                    placeholder='TO'
                    options={crossBorderBank}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.account_number || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='TO'
                        placeholder='TO'
                        error={Boolean(errors['to'])}
                        {...(errors['to'] && {
                          helperText: errors['to']?.message
                        })}
                      />
                    )}
                    renderOption={(props, option) => (
                      <ListItem {...props} value={option.id} key={option.id}>
                        <ListItemText primary={option.account_number} />
                      </ListItem>
                    )}
                  />
                )}
              />

              <Controller
                name='amount'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Amount'
                    type='number'
                    onChange={onChange}
                    error={Boolean(errors.amount)}
                    {...(errors.amount && { helperText: errors.amount.message })}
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
                    placeholder='CURRENCY'
                    options={currencyList}
                    value={value}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    onChange={(e, data) => onChange(data)}
                    ListboxComponent={List}
                    getOptionLabel={option => option.label || ''}
                    renderInput={params => (
                      <CustomTextField
                        {...params}
                        label='CURRENCY'
                        placeholder='CURRENCY'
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
                name='purpose_transfer'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Purpose of Transfer / Additional Notes'
                    onChange={onChange}
                    error={Boolean(errors.purpose_transfer)}
                    {...(errors.purpose_transfer && { helperText: errors.purpose_transfer.message })}
                  />
                )}
              />

              <Controller
                name='uetr_reference_id'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='UETR / Reference ID'
                    onChange={onChange}
                    error={Boolean(errors.uetr_reference_id)}
                    {...(errors.uetr_reference_id && { helperText: errors.uetr_reference_id.message })}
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

      <Dialog
        open={statusopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleToggleStatus()
          }
        }}
        maxWidth='md'
        fullWidth
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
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
            <CustomTextField
              select
              fullWidth
              value={item?.status}
              sx={{ mb: 4 }}
              label='Select status'
              onChange={(e: any) => setItem({ ...item, status: e.target.value })}
            >
              {POBOSTATUS.map((item, i) => (
                <MenuItem value={item} key={i}>
                  {item}
                </MenuItem>
              ))}
            </CustomTextField>
          </Box>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleToggleStatus}>
            Disagree
          </Button>
          <Button color='success' onClick={onStatusUpdateSubmit}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={uploadopen}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={(event, reason) => {
          if (reason !== 'backdropClick') {
            handleUploadDialogToggle()
          }
        }}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <FileUploaderRestrictions
            accept={{
              'application/msword': ['.pdf']
            }}
            extentions='*.PDF'
            setFiles={setFile}
            files={file}
            maxSize={['1048576', '2 MB']}
          />
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={() => handleUploadDialogToggle()}>
            Disagree
          </Button>
          <Button disabled={!file.length} color='success' onClick={handleUploading}>
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default BpayInfoComponent
