// ** React Imports
import { useEffect, useState } from 'react'
// ** MUI Imports
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import {
  IconButton,
  Box,
  Card,
  Grid,
  Button,
  Dialog,
  Typography,
  DialogTitle,
  DialogContent,
  Tooltip,
  DialogContentText,
  DialogActions,
  MenuItem
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import toast from 'react-hot-toast'

import { create_transferLimit, delete_transferLimit, edit_transferLimit, get_transferLimit } from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'
import { getPSPnames } from 'src/_api/payouttrx'

interface transferLimitRowType {
  pspName: string
  minLimit: number
  maxLimit: number
  createdAt?: string
  updatedAt?: string
  _id?: string
}

const defaultValues: transferLimitRowType = {
  pspName: '',
  minLimit: 0,
  maxLimit: 0
}

const schema = yup.object().shape({
  pspName: yup.string().required(),
  minLimit: yup.number().required(),
  maxLimit: yup.number().optional()
})

interface CellType {
  row: transferLimitRowType
}

const Transferlimit = () => {
  // ** States
  const { setLoading } = useLoading()
  const [data, setData] = useState<any[]>([])
  const [open, setOpen] = useState<boolean>(false)
  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  
  const [pspData, setPspData] = useState<any[]>([])
  const [rowId, setRowId] = useState<string>('')

  const handleClickOpen = () => setConfirmationopen(true)
  const handleClose = () => setConfirmationopen(false)

  const handleDeletePermission = (row: transferLimitRowType) => {
    handleClickOpen()
    setRowId(row._id ?? '')
  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_transferLimit(rowId)
    if (rdata.status) {
      toast.success(rdata.message)
      setData(rdata.data)
    }
    handleClose()
  }

  const handleDialogToggle = () => {
    setRowId('')
    setOpen(!open)
  }
  const {
    reset,
    control,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

  const handleEdit = (row: transferLimitRowType) => {
    setRowId(row._id ?? '')
    Object.keys(defaultValues).forEach(key =>
      setValue(key as keyof transferLimitRowType, row[key as keyof transferLimitRowType])
    )
    setOpen(true)
  }

  const onSubmit = async (data: transferLimitRowType) => {
    let rdata: any
    if (rowId.length > 0) {
      data._id = rowId
      rdata = await edit_transferLimit(data)
    } else rdata = await create_transferLimit(data)
    if (rdata.status) {
      toast.success(rdata.message)
      setData(rdata.data)
    }
    handleDialogToggle()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 100,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Edit Limit'>
            <IconButton onClick={() => handleEdit(row)}>
              <Icon icon='tabler:edit' />
            </IconButton>
          </Tooltip>

          <Tooltip placement='top' title='Remove Limit'>
            <IconButton onClick={() => handleDeletePermission(row)}>
              <Icon color='red' icon='tabler:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
    {
      flex: 0.15,
      minWidth: 250,
      field: 'pspName',
      headerName: 'PSP Name',
      renderCell: ({ row }: CellType) => <Typography>{row.pspName}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 250,
      field: 'minLimit',
      headerName: 'Minimum Limit',
      renderCell: ({ row }: CellType) => <Typography>{row.minLimit}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 250,
      field: 'maxLimit',
      headerName: 'Maximum Limit',
      renderCell: ({ row }: CellType) => <Typography>{row.maxLimit}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 250,
      field: 'createdAt',
      headerName: 'Create At',
      renderCell: ({ row }: CellType) => <Typography>{row.createdAt}</Typography>
    },
    {
      flex: 0.15,
      minWidth: 250,
      field: 'updatedAt',
      headerName: 'Updated At',
      renderCell: ({ row }: CellType) => <Typography>{row.updatedAt}</Typography>
    }
  ]

  const init = async () => {
    setLoading(true)
    const rdata = await get_transferLimit()
    setRowId('')
    const pspData = await getPSPnames(true)
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    if(pspData.status) {
      setPspData(pspData.data)
    }
  }

  useEffect(() => {
    init()
  }, [])
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Payment Service Provider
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
                }}
              >
                Add
              </Button>
            </Box>
            <DataGrid
              autoHeight
              rows={data.map((row: transferLimitRowType, index) => ({ ...row, id: index }))}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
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
        <DialogTitle id='alert-dialog-title'>Add Transfer Limits</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Controller
              name='pspName'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                    select
                    fullWidth
                    value={value}
                    sx={{ mb: 4 }}
                    label='PSP Name'
                    onChange={onChange}
                    error={Boolean(errors.pspName)}
                    {...(errors.pspName && { helperText: errors.pspName.message })}
                  >
                    {pspData.map((item: any, index: number) => (
                      <MenuItem key={index} value={item.name}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
              )}
            />
            <Controller
              name='minLimit'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  type='number'
                  value={value}
                  sx={{ mb: 4 }}
                  label='Minimum Limit'
                  onChange={onChange}
                  placeholder='Minimum Limit'
                  error={Boolean(errors['minLimit'])}
                  {...(errors['minLimit'] && {
                    helperText: errors['minLimit']?.message
                  })}
                />
              )}
            />
            <Controller
              name='maxLimit'
              control={control}
              rules={{ required: true }}
              render={({ field: { value, onChange } }) => (
                <CustomTextField
                  fullWidth
                  type='number'
                  value={value}
                  sx={{ mb: 4 }}
                  label='Maximum Limit'
                  onChange={onChange}
                  placeholder='Maximum Limit'
                  error={Boolean(errors['maxLimit'])}
                  {...(errors['maxLimit'] && {
                    helperText: errors['maxLimit']?.message
                  })}
                />
              )}
            />

            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Add Tranfer Limits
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

export default Transferlimit
