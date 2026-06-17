// ** React Imports
import { ChangeEvent, SyntheticEvent, useCallback, useEffect, useRef, useState } from 'react'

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
  MenuItem,
  MenuList,
  Paper,
  Popper
} from '@mui/material'

import toast from 'react-hot-toast'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
// ** actions
import { getAvailableDownload, get_all_dashboard_vaccounts_va, get_currencyList, get_org_users } from 'src/_api'
import { apidomain, IBAN_ass } from 'src/configs'
import { useLoading } from 'src/hooks/useAuth'
// ** Third Party Imports
import {
  create_bankprovider,
  delete_bankprovider,
  get_bankprovider,
  update_bankprovider,
  export_bankprovider
} from 'src/_api/vabankprovider'
import { Column_bankproviderTYPE, bankproviderTYPE } from 'src/_api/vabankprovider/type'
import { ThemeColor } from 'src/@core/layouts/types'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Country, State, City } from 'country-state-city'

interface QueryType {
  createdAt: {
    start: Date | null
    end: Date | null
  }
  provider_name: string
  currency: string
  prefix: number
  subfix: number
  bank_name: string
  swift_code: string
  beneficiary_bank: string
  beneficiary_swift_code: string
  bank_address: string
}

const schema = yup.object().shape({
  provider_name: yup.string().required('Provider Name is required'),
  currency: yup.string().required('Currency is required'),
  prefix: yup.number().required('Prefix is required'),
  subfix: yup.number().required('Subfix is required'),
  bank_name: yup.string().required('Bank Name is required'),
  swift_code: yup.string().required('Swift Code is required'),
  beneficiary_bank: yup.string().required('Beneficiary Bank is required'),
  beneficiary_swift_code: yup.string().required('Beneficiary Bank Swift Code is required'),
  bank_address: yup.string().required('Bank Address is required'),
  provider_nickname: yup.string().required('Provider Nickname is required'),
  correspondent_bank: yup.string().required('correspondent bank is required'),
  correspondent_swift: yup.string().required('correspondent swift is required'),
  branch: yup
    .string()
    .required('branch is required')
})

const defaultValues = {
  provider_name: '',
  currency: '',
  prefix: 0,
  subfix: 0,
  bank_name: '',
  swift_code: '',
  beneficiary_bank: '',
  beneficiary_swift_code: '',
  bank_address: '',
  provider_nickname: '',
  branch: '',
  correspondent_swift: '',
  correspondent_bank: '',
}

interface StatusType {
  [key: string]: ThemeColor
}

interface CellType {
  row: Column_bankproviderTYPE
}

const BpayInfoComponent = () => {
  // ** State
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'provider_name',
      minWidth: 200,
      headerName: 'Provider Company Name',
      renderCell: ({ row }: CellType) => <>{row.provider_name}</>
    },
    {
      flex: 0.25,
      field: 'provider_nickname',
      minWidth: 200,
      headerName: 'Provider Nickname',
      renderCell: ({ row }: CellType) => <>{row.provider_nickname}</>
    },
    {
      flex: 0.25,
      field: 'currency',
      minWidth: 200,
      headerName: 'currency',
      renderCell: ({ row }: CellType) => <>{row.currency?.currency}</>
    },
    {
      flex: 0.25,
      field: 'prefix',
      minWidth: 200,
      headerName: 'prefix',
      renderCell: ({ row }: CellType) => <>{row.prefix}</>
    },
    {
      flex: 0.25,
      field: 'suffix ',
      minWidth: 200,
      headerName: 'suffix ',
      renderCell: ({ row }: CellType) => <>{row.subfix}</>
    },
    {
      flex: 0.25,
      field: 'bank_name',
      minWidth: 200,
      headerName: 'bank name',
      renderCell: ({ row }: CellType) => <>{row.bank_name}</>
    },
    // {
    //   flex: 0.25,
    //   field: 'org_userid',
    //   minWidth: 200,
    //   headerName: 'ORG ID',
    //   renderCell: ({ row }: CellType) => <>{row.org_userid?.id}</>
    // },
    {
      flex: 0.25,
      field: 'bank_address',
      minWidth: 200,
      headerName: 'bank address',
      renderCell: ({ row }: CellType) => <>{row.bank_address}</>
    },

    {
      flex: 0.25,
      field: 'beneficiary_bank',
      minWidth: 200,
      headerName: 'beneficiary bank',
      renderCell: ({ row }: CellType) => <>{row.beneficiary_bank}</>
    },
    {
      flex: 0.25,
      field: 'beneficiary_swift_code',
      minWidth: 200,
      headerName: 'beneficiary swift_code',
      renderCell: ({ row }: CellType) => <>{row.beneficiary_swift_code}</>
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
  const [currencyList, setCurrencyList] = useState<any[]>([])
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [orgUserList, setOrgUserList] = useState<any[]>([])

  const handleClose = () => setConfirmationopen(false)

  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [item, setItem] = useState<Column_bankproviderTYPE>({
    provider_name: '',
    currency: '',
    prefix: 0,
    subfix: 0,
    bank_name: '',
    swift_code: '',
    beneficiary_bank: '',
    beneficiary_swift_code: '',
    bank_address: '',
    // org_userid: '',
    createdAt: new Date(),
    updatedAt: new Date(),
    id: '',
    provider_nickname: '',
    branch: '',
    correspondent_swift: '',
    correspondent_bank: '',
  })
  const [isUpdate, setIsUpdate] = useState<boolean>(false)
  //search querys
  // ** States
  const [query, setQuery] = useState<QueryType>({
    createdAt: {
      start: null,
      end: null
    },
    provider_name: '',
    currency: '',
    prefix: 0,
    subfix: 0,
    bank_name: '',
    swift_code: '',
    beneficiary_bank: '',
    beneficiary_swift_code: '',
    bank_address: ''
  })

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_bankprovider(options[index])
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

  const handleEditPermission = (row: Column_bankproviderTYPE) => {
    setIsUpdate(true)
    setItem(row)
    setOpen(true)
    setValue('provider_name', row.provider_name)
    setValue('currency', row.currency?.id)
    setValue('prefix', row.prefix)
    setValue('subfix', row.subfix)
    setValue('bank_name', row.bank_name)
    setValue('swift_code', row.swift_code)
    setValue('beneficiary_swift_code', row.beneficiary_swift_code)
    setValue('beneficiary_bank', row.beneficiary_bank)
    setValue('bank_address', row.bank_address)
    setValue('provider_nickname', row.provider_nickname)
    setValue('branch', item.branch)
    setValue('correspondent_bank', item.correspondent_bank)
    setValue('correspondent_swift', item.correspondent_swift)
  }

  const handleAddBtn = () => {
    // setValue('name', '')
    // setValue('description', '')
    // setValue('return_url', '')
    // setValue('country_code', '')
    // setValue('callback_url', '')
    setIsUpdate(false)
    setOpen(true)
  }

  const onSubmit = async (row: bankproviderTYPE) => {
    const row_ = row as Column_bankproviderTYPE
    setLoading(true)
    let rdata: any
    if (isUpdate) {
      rdata = await update_bankprovider({
        pagination: paginationModel,
        params: { ...row_, id: item?.id },
        query: query
      })
    } else {
      rdata = await create_bankprovider({
        pagination: paginationModel,
        params: row_,
        query: query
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
  const handleDelete = (row: Column_bankproviderTYPE) => {
    setConfirmationopen(true)
    setItem(row)
  }

  const onDeleteSubmit = async () => {
    setLoading(true)
    const rdata = await delete_bankprovider({ _id: item?.id, pagination: paginationModel, query: query })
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
      createdAt: query.createdAt
      // name: query.name,
      // callback_url: query.callback_url,
      // return_url: query.return_url,
      // country_code: query.country_code,
      // description: query.description
    }
    const rdata = await get_bankprovider({ pagination: paginationModel, query: query_ })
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
      provider_name: '',
      currency: '',
      prefix: 0,
      subfix: 0,
      bank_name: '',
      swift_code: '',
      beneficiary_bank: '',
      beneficiary_swift_code: '',
      bank_address: ''
      // name: '',
      // callback_url: '',
      // return_url: '',
      // description: '',
      // country_code: ''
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

    // get_org_users().then(cdata => {
    //   if (cdata.status) {
    //     setOrgUserList(cdata.data)
    //   }
    // })

    get_currencyList().then(cdata => {
      if (cdata.status) {
        setCurrencyList(cdata.data)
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
                Bank Provider
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>

        <Grid item xs={12}>
          <Card>
            <Grid container padding={3} gap={2}>
              <Grid md={2} item>
                <CustomTextField
                  fullWidth
                  value={query.provider_name}
                  name='provider_name'
                  sx={{ mb: 4 }}
                  label='Provider Company Name'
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
              <Grid item sx={{ pl: 2 }} md={3}>
                <Button size='small' variant='contained' onClick={() => handleAddBtn()}>
                  Add Bank Provider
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
            {isUpdate ? "Upate" : "Create"} Bank Provider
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
              {/* <Controller
                name='org_userid'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Organization'
                    onChange={onChange}
                    error={Boolean(errors.org_userid)}
                    {...(errors.org_userid && { helperText: errors.org_userid.message })}
                  >
                    {orgUserList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item._id}>
                        {item.id} {item.username}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              /> */}

              <Controller
                name='provider_name'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Provider Company Name'
                    onChange={onChange}
                    error={Boolean(errors.provider_name)}
                    {...(errors.provider_name && { helperText: errors.provider_name.message })}
                  />
                )}
              />
              <Controller
                name='provider_nickname'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Provider Nick Name'
                    onChange={onChange}
                    error={Boolean(errors.provider_nickname)}
                    {...(errors.provider_nickname && { helperText: errors.provider_nickname.message })}
                  />
                )}
              />
              <Controller
                name='currency'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Currency'
                    onChange={onChange}
                    error={Boolean(errors.currency)}
                    {...(errors.currency && { helperText: errors.currency.message })}
                  >
                    {currencyList.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.value}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <Controller
                name='prefix'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='prefix'
                    onChange={onChange}
                    error={Boolean(errors.prefix)}
                    {...(errors.prefix && { helperText: errors.prefix.message })}
                  />
                )}
              />

              {/* <Controller
                name='subfix'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    type='number'
                    sx={{ mb: 4 }}
                    label='subfix'
                    onChange={onChange}
                    error={Boolean(errors.subfix)}
                    {...(errors.subfix && { helperText: errors.subfix.message })}
                  />
                )}
              /> */}

              <Controller
                name='subfix'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='suffix'
                    onChange={onChange}
                    error={Boolean(errors.subfix)}
                    {...(errors.subfix && { helperText: errors.subfix.message })}
                  >
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item: any, index: number) => (
                      <MenuItem key={index} value={item}>
                        {item}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <Controller
                name='bank_name'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Bank Name'
                    onChange={onChange}
                    error={Boolean(errors.bank_name)}
                    {...(errors.bank_name && { helperText: errors.bank_name.message })}
                  />
                )}
              />
              <Controller
                name='branch'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Branch Name'
                    onChange={onChange}
                    placeholder='PT DBS Bank Indonesia'
                    error={Boolean(errors.branch)}
                    {...(errors.branch && { helperText: errors.branch.message })}
                  />
                )}
              />
              <Controller
                name='swift_code'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Swift code'
                    onChange={onChange}
                    error={Boolean(errors.swift_code)}
                    {...(errors.swift_code && { helperText: errors.swift_code.message })}
                  />
                )}
              />
          
            
              <Controller
                name='correspondent_bank'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Correspondent Bank'
                    onChange={onChange}
                    placeholder='JPMorgan Chase Bank'
                    error={Boolean(errors.correspondent_bank)}
                    {...(errors.correspondent_bank && { helperText: errors.correspondent_bank.message })}
                  />
                )}
              />
              <Controller
                name='correspondent_swift'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Correspondent Swift Address'
                    onChange={onChange}
                    placeholder='CHASUS33'
                    error={Boolean(errors.correspondent_swift)}
                    {...(errors.correspondent_swift && { helperText: errors.correspondent_swift.message })}
                  />
                )}
              />
              <Controller
                name='beneficiary_bank'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Beneficiary Bank'
                    onChange={onChange}
                    error={Boolean(errors.beneficiary_bank)}
                    {...(errors.beneficiary_bank && { helperText: errors.beneficiary_bank.message })}
                  />
                )}
              />

              <Controller
                name='beneficiary_swift_code'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Beneficiary Bank Swift Code'
                    onChange={onChange}
                    error={Boolean(errors.beneficiary_swift_code)}
                    {...(errors.beneficiary_swift_code && { helperText: errors.beneficiary_swift_code.message })}
                  />
                )}
              />

              <Controller
                name='bank_address'
                rules={{ required: true }}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Bank Address'
                    onChange={onChange}
                    error={Boolean(errors.bank_address)}
                    {...(errors.bank_address && { helperText: errors.bank_address.message })}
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
