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
import { ButtonGroup, ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import { getAvailableDownload } from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'
//indivaidualy external file.
import { addRemittance, export_remittance, getRemittance } from 'src/_api/remittance'
import { RemiRowType, mssType } from 'src/types/apps/remittanceTypes'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import { apidomain, GroupType, remittance, smerchant, transferTypes } from 'src/configs'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs, { Dayjs } from 'dayjs'
import { Stack } from '@mui/system'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import DatePicker from 'react-datepicker'
import { subMonths } from 'date-fns'
import CustomInput from 'src/components/CustomInput'

interface QueryType {
  createdAtFrom: DateType
  createdAtTo: DateType
}

const schema = yup.object().shape({
  merchant: yup.string().required(),
  transfer_type: yup.string().required(),
  amount: yup.string().required(),
  merchant_rNum: yup.string().required(),
  benefy_type: yup.string().required(),
  benefy_no: yup.string().required()
})

const defaultValues: RemiRowType = {
  merchant: '',
  transfer_type: '',
  amount: '',
  merchant_rNum: '',
  benefy_type: '',
  benefy_no: '',
  benefy_ifsc: '',
  benefy_name: '',
  benefy_bank: '',
  benefy_bank_branch: ''
}

interface CellType {
  row: RemiRowType
}

const UserManage = () => {
  // ** States
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [query, setQuery] = useState<QueryType>({
    createdAtFrom: subMonths(new Date(), 1),
    createdAtTo: new Date()
  })
  const [open, setOpen] = useState<boolean>(false)

  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_remittance(options[index])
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

  const handleDialogToggle = () => setOpen(!open)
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

  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const handleAddBtn = (row: RemiRowType) => {
    setValue('merchant', row.merchant)
    setValue('transfer_type', row.transfer_type)
    setValue('amount', row.amount)
    setValue('merchant_rNum', row.merchant_rNum)
    setValue('benefy_type', row.benefy_type)
    setValue('benefy_no', row.benefy_no)
    setValue('benefy_ifsc', row.benefy_ifsc)
    setValue('benefy_name', row.benefy_name)
    setValue('benefy_bank', row.benefy_bank)
    setValue('benefy_bank_branch', row.benefy_bank_branch)
    setOpen(true)
  }

  const onSubmit = async (data: RemiRowType) => {
    const rdata = await addRemittance({ data })
    if (rdata.status) {
      toast.success('successfully created.')
      init()
    }
    handleDialogToggle()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.25,
      minWidth: 250,
      sortable: false,
      field: 'merchant',
      headerName: 'Search Merchant'
    },
    {
      flex: 0.25,
      minWidth: 250,
      sortable: false,
      field: 'transfer_type',
      headerName: 'Transfer Type'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'amount',
      headerName: 'Amount'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'merchant_rNum',
      headerName: 'Merchant Reference Number'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_type',
      headerName: 'Beneficiary Type'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_no',
      headerName: 'Beneficiary A/C No'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_ifsc',
      headerName: 'Beneficiary IFSC Code'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_name',
      headerName: 'Beneficiary Name'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_bank',
      headerName: 'Beneficiary Name'
    },
    {
      flex: 0.25,
      minWidth: 180,
      sortable: false,
      field: 'benefy_bank_branch',
      headerName: 'Beneficiary Name'
    },
    {
      flex: 0.25,
      minWidth: 180,
      field: 'createdAt',
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => row.createdAt?.toString().split('T')[0]
    }
  ]

  const init = async () => {
    setLoading(true)
    const rdata = await getRemittance({ pagenation: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  useEffect(() => {
    getAvailableDownload(remittance).then(rdata_ => {
      if (rdata_.status && rdata_.data) {
        setIsexportavailable(true)
      }
    })
  }, [])
  useEffect(() => {
    init()
  }, [paginationModel, query])
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Manual Remittance
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box
              sx={{
                p: 5,
                pb: 3,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '20%'
              }}
            >
              <DatePickerWrapper>
                <DatePicker
                  selectsRange
                  id='date-range-picker'
                  selected={query.createdAtFrom}
                  startDate={query.createdAtFrom}
                  endDate={query.createdAtTo}
                  onChange={([start, end]: any) => setQuery({ ...query, createdAtFrom: start, createdAtTo: end })}
                  shouldCloseOnSelect={false}
                  popperPlacement={'bottom-start'}
                  customInput={
                    <CustomInput
                      start={query.createdAtFrom as Date | number}
                      end={query.createdAtTo as Date | number}
                    />
                  }
                />
              </DatePickerWrapper>
            </Box>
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
              <Button
                sx={{ mb: 2 }}
                variant='contained'
                onClick={() => {
                  handleDialogToggle()
                }}
              >
                Add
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
              rows={data.data.map((row: RemiRowType, index) => ({ ...row, id: index }))}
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
        <DialogTitle id='alert-dialog-title'>Add Remittance</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name='merchant'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  select
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Search Merchant'
                  onChange={onChange}
                  error={Boolean(errors.merchant)}
                  {...(errors.merchant && { helperText: errors.merchant.message })}
                >
                  {smerchant.map((item, i) => (
                    <MenuItem value={item} key={i}>
                      {item}
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />
            <Controller
              name='transfer_type'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  select
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Transfer Type'
                  onChange={onChange}
                  error={Boolean(errors.transfer_type)}
                  {...(errors.transfer_type && { helperText: errors.transfer_type.message })}
                >
                  {transferTypes.map((item, i) => (
                    <MenuItem value={item} key={i}>
                      {item}
                    </MenuItem>
                  ))}
                </CustomTextField>
              )}
            />
            <Controller
              name='amount'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Amount'
                  onChange={onChange}
                  placeholder='Amount'
                  error={Boolean(errors.amount)}
                  {...(errors.amount && { helperText: errors.amount.message })}
                />
              )}
            />
            <Controller
              name='merchant_rNum'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Merchant Reference Number'
                  onChange={onChange}
                  placeholder='Merchant Reference Number'
                  error={Boolean(errors.merchant_rNum)}
                  {...(errors.merchant_rNum && { helperText: errors.merchant_rNum.message })}
                />
              )}
            />
            <Controller
              name='benefy_type'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary Type'
                  onChange={onChange}
                  placeholder='Beneficiary Type'
                  error={Boolean(errors.benefy_type)}
                  {...(errors.benefy_type && { helperText: errors.benefy_type.message })}
                />
              )}
            />
            <Controller
              name='benefy_no'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary A/C No'
                  onChange={onChange}
                  placeholder='Beneficiary A/C No'
                  error={Boolean(errors.benefy_no)}
                  {...(errors.benefy_no && { helperText: errors.benefy_no.message })}
                />
              )}
            />
            <Controller
              name='benefy_ifsc'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary IFSC Code'
                  onChange={onChange}
                  placeholder='Beneficiary IFSC Code'
                  error={Boolean(errors.benefy_ifsc)}
                  {...(errors.benefy_ifsc && { helperText: errors.benefy_ifsc.message })}
                />
              )}
            />
            <Controller
              name='benefy_name'
              control={control}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary Name'
                  onChange={onChange}
                  placeholder='Beneficiary Name'
                  error={Boolean(errors.benefy_ifsc)}
                  {...(errors.benefy_ifsc && { helperText: errors.benefy_ifsc.message })}
                />
              )}
            />
            <Controller
              name='benefy_bank'
              control={control}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary Bank'
                  onChange={onChange}
                  placeholder='Beneficiary Bank'
                  error={Boolean(errors.benefy_ifsc)}
                  {...(errors.benefy_ifsc && { helperText: errors.benefy_ifsc.message })}
                />
              )}
            />
            <Controller
              name='benefy_bank_branch'
              control={control}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  value={value}
                  sx={{ mb: 4 }}
                  label='Beneficiary Bank Branch'
                  onChange={onChange}
                  placeholder='Beneficiary Bank Branch'
                  error={Boolean(errors.benefy_ifsc)}
                  {...(errors.benefy_ifsc && { helperText: errors.benefy_ifsc.message })}
                />
              )}
            />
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
    </>
  )
}

export default UserManage
