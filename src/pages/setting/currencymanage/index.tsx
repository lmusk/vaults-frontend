// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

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
import { DialogActions, DialogContentText, Link } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Types Imports

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import toast from 'react-hot-toast'
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import { get_currency, create_currency, delete_currency, edit_currency, changeorder_currency } from 'src/_api'
import { CurrencyRowType, createCurrencyParams } from 'src/_api/currencymanage/type'

const schema = yup.object().shape({
  currency: yup.string().required(),
})

const defaultValues = {
  currency: ""
}

interface CellType {
  row: CurrencyRowType
}
const defaultColumns: GridColDef[] = [
  {
    flex: 0.1,
    field: 'currency',
    minWidth: 200,
    headerName: 'currency',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.currency)}</Typography>
  },
  // {
  //   flex: 0.1,
  //   field: 'icon',
  //   minWidth: 100,
  //   headerName: 'Icon',
  //   renderCell: ({ row }: CellType) => <IconifyIcon icon={row.icon} />
  // }
]
const DatacenterManage = () => {
  // ** State

  const { setLoading } = useContext(LoadingContext)
  const [update, setUpdate] = useState(false);
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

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
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [item, setItem] = useState<CurrencyRowType | null>(null);


  const handleClose = () => setConfirmationopen(false)
  const handleClickOpen = () => setConfirmationopen(true);
  const handleDialogToggle = () => setOpen(!open)

  const {
    reset,
    control,
    setValue,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const handleDeleteDataCenter = (row: CurrencyRowType) => {
    handleClickOpen()
    setItem(row)
  }

  const handleChangeOrder = async (row: CurrencyRowType, flag: boolean) => {
    const rdata = await changeorder_currency({
      data: row,
      flag,
      pagenation: paginationModel
    })
    if (rdata) {
      setData(rdata.data)
    }
  }

  const handleEditApimanage = (row: CurrencyRowType) => {
    setItem(row)
    handleDialogToggle()
    setUpdate(true)
    setValue("currency", row.currency)
    // setValue("icon", row.icon)
  }


  const onSubmit = async (data: CurrencyRowType) => {
    const param: createCurrencyParams = {
      data,
      pagenation: paginationModel
    }
    if (update) {
      const param_ = {
        pagenation: paginationModel,
        data: {
          ...param.data, _id: item?.id
        }
      }
      const rdata = await edit_currency(param_)
      if (rdata.status) {
        toast.success('successfully created.')
        reset(defaultValues)
        setData(rdata.data)
      }
    } else {
      const rdata = await create_currency(param)
      if (rdata.status) {
        toast.success('successfully created.')
        reset(defaultValues)
        setData(rdata.data)
      }

    }
    handleDialogToggle()
  }

  const onDeleteSubmit = async () => {
    if (!item) {
      handleClose()
      return;
    }
    const rdata = await delete_currency({ _id: item?.id, pagenation: paginationModel });
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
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
          <IconButton color='success' onClick={() => handleEditApimanage(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDeleteDataCenter(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
          <IconButton color='primary' onClick={() => handleChangeOrder(row, true)}>
            <Icon icon='tabler:circle-arrow-up' />
          </IconButton>
          <IconButton color='primary' onClick={() => handleChangeOrder(row, false)}>
            <Icon icon='tabler:circle-arrow-down' />
          </IconButton>
        </Box>
      )
    },
    ...defaultColumns
  ]

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await get_currency({ pagenation: paginationModel });
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }

  }, [paginationModel])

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
                Currency Manage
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
                justifyContent: 'space-between'
              }}
            >
              <Button
                sx={{ mb: 2 }}
                variant='contained'
                onClick={() => {
                  setUpdate(false);
                  handleDialogToggle()
                }}
              >
                Add Currency
              </Button>
            </Box>
            <DataGrid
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
            {update ? "Update Currency" : "Add Currency"}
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
              maxWidth: 360,
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column'
            }}
          >
            <form onSubmit={handleSubmit(onSubmit)}>
              <Controller
                name='currency'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='currency'
                    onChange={onChange}
                    placeholder='currency'
                    error={Boolean(errors.currency)}
                    {...(errors.currency && { helperText: errors.currency.message })}
                  />
                )}
              />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  Ok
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

export default DatacenterManage
