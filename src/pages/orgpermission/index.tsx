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

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Store Imports
// import { useDispatch, useSelector } from 'react-redux'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
// import TableHeader from 'src/views/apps/permissions/TableHeader'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Types Imports
// import { RootState, AppDispatch } from 'src/store'
import {
  PermissionRowType,
  createPermissionParams,
  orderupdatePermissionParams,
  updatePermissionParams
} from 'src/types/apps/permissionTypes'

// ** Types

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import {
  allget_orgpermission,
  create_orgpermission,
  delete_orgpermission,
  get_orgpermission,
  orderupdate_orgpermission,
  update_orgpermission
} from 'src/_api'
import { pageSizeOptions } from 'src/configs'
import toast from 'react-hot-toast'
import { DialogActions, DialogContentText, MenuItem } from '@mui/material'
import { useLoading } from 'src/hooks/useAuth'

interface UserData {
  title: string
  description: string
  parentId: string
}

const schema = yup.object().shape({
  title: yup.string().required(),
  parentId: yup.string().required()
})

const defaultValues = {
  title: '',
  description: '',
  parentId: ''
}

interface CellType {
  row: PermissionRowType
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'order',
    minWidth: 100,
    headerName: 'order',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.order}</Typography>
  },
  {
    flex: 0.25,
    field: 'id',
    minWidth: 150,
    headerName: 'id',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.id}</Typography>
  },
  {
    flex: 0.25,
    field: 'parentId',
    minWidth: 150,
    headerName: 'parentId',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.parentId}</Typography>
  },
  {
    flex: 0.25,
    field: 'title',
    minWidth: 240,
    headerName: 'title',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.title}</Typography>
  },
  {
    flex: 0.25,
    field: 'description',
    minWidth: 350,
    headerName: 'Title Description',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.description}</Typography>
  }
]

const PermissionsTable = () => {
  // ** context
  const { setLoading } = useLoading()
  // ** State

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [allpermissions, setAllpermissions] = useState<{ label: string; value: string; id: string }[]>([])

  const [item, setItem] = useState<PermissionRowType>({
    parentId: '',
    title: '',
    description: '',
    id: '',
    order: 0,
    _id: ''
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
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [update, setUpdate] = useState<boolean>(false)

  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClickOpen = () => setConfirmationopen(true)

  const handleClose = () => setConfirmationopen(false)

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

  const handleEditPermission = (row: PermissionRowType) => {
    // setEditValue(name)
    setOpen(true)
    setValue('title', row.title)
    setValue('description', row.description)
    setValue('parentId', row.parentId)
    setItem(row)
    setUpdate(true)
  }

  const handleDeletePermission = (row: PermissionRowType) => {
    handleClickOpen()
    setItem(row)
  }

  const handleUpDownPermission = async (row: PermissionRowType, action: string) => {
    const param: orderupdatePermissionParams = {
      pagenation: paginationModel,
      action,
      _id: row._id
    }
    const rdata = await orderupdate_orgpermission(param)
    if (rdata.status) {
      toast.success('successfully created.')
      setData(rdata.data)
    }
  }

  const onSubmit = async (data: UserData) => {
    if (update) {
      const param: updatePermissionParams = {
        title: data.title,
        description: data.description,
        parentId: data.parentId,
        pagenation: paginationModel,
        _id: item._id
      }
      setLoading(true)
      const rdata = await update_orgpermission(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully updated.')
        setData(rdata.data)
      }
    } else {
      const param: createPermissionParams = {
        title: data.title,
        description: data.description,
        parentId: data.parentId,
        pagenation: paginationModel
      }
      setLoading(true)
      const rdata = await create_orgpermission(param)
      setLoading(false)
      if (rdata.status) {
        toast.success('successfully created.')
        setData(rdata.data)
      }
    }
    handleDialogToggle()
    init()
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_orgpermission({ _id: item._id, pagenation: paginationModel })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    init()
    handleClose()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 200,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton color='success' onClick={() => handleEditPermission(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDeletePermission(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
          <IconButton color='info' onClick={() => handleUpDownPermission(row, 'up')}>
            <Icon icon='tabler:arrow-up' />
          </IconButton>
          <IconButton color='info' onClick={() => handleUpDownPermission(row, 'down')}>
            <Icon icon='tabler:arrow-down' />
          </IconButton>
        </Box>
      )
    },
    ...defaultColumns
  ]

  const getPaginate = async () => {
    setLoading(true)
    const rdata = await get_orgpermission({ pagenation: paginationModel })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const init = useCallback(async () => {
    const rdata = await allget_orgpermission()
    if (rdata.status) {
      setAllpermissions(rdata.data)
    }
  }, [])

  useEffect(() => {
    getPaginate()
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
                ORG Permissions List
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
                  handleDialogToggle()
                  setUpdate(false)
                }}
              >
                Add Permission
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
            Add New Permission
          </Typography>
          <Typography color='text.secondary'>Permissions you may use and assign to your users.</Typography>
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
                name='title'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='title'
                    onChange={onChange}
                    placeholder='admin'
                    error={Boolean(errors.title)}
                    {...(errors.title && { helperText: errors.title.message })}
                  />
                )}
              />
              <Controller
                name='description'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Title Description'
                    onChange={onChange}
                    placeholder='admin'
                    error={Boolean(errors.description)}
                    {...(errors.description && { helperText: errors.description.message })}
                  />
                )}
              />
              <Controller
                name='parentId'
                control={control}
                rules={{ required: true }}
                render={({ field: { value, onChange } }) => (
                  <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='Select Parent'
                    onChange={onChange}
                    error={Boolean(errors.parentId)}
                    {...(errors.parentId && { helperText: errors.parentId.message })}
                  >
                    {allpermissions.map((item: { label: string; value: string; id: string }) => (
                      <MenuItem key={item.id} value={item.id}>
                        {item.label}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />

              <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
                <Button type='submit' variant='contained'>
                  {update ? 'Update Permission' : 'Create Permission'}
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

export default PermissionsTable
