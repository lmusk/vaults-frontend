// ** React Imports
import { ChangeEvent, useContext, useEffect, useState } from 'react'

import { format } from 'date-fns'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DialogActions, DialogContentText } from '@mui/material'
import Pagination from '@mui/material/Pagination'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import toast from 'react-hot-toast'

// ** Icon Imports.
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import { ThemeColor } from 'src/@core/layouts/types'
import CustomChip from 'src/@core/components/mui/chip'
import { LoadingContext } from 'src/context/LoadingContext'
import CreateLoan from './create'
import { deleteLoan, getLoans } from 'src/_api/loanmanage'
import { Loan } from 'src/types/apps/loanTypes'

interface CellType {
  row: Loan
}

interface UserStatusType {
  [key: string]: ThemeColor
}

const stausObj: UserStatusType = {
  due: 'error',
  active: 'success',
  closed: 'info'
}

const getTotal = (row: Loan) => row.amount * (1 + row.interest * row.months)

const getMonthly = (row: Loan) => getTotal(row) / row.months

const defaultColumns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'id',
    minWidth: 100,
    headerName: 'id',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.id}</Typography>
  },
  {
    flex: 0.25,
    field: 'purpose',
    minWidth: 100,
    headerName: 'purpose',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.purpose}</Typography>
  },
  {
    flex: 0.25,
    field: 'userId',
    minWidth: 100,
    headerName: 'userId',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.userId.username}</Typography>
  },
  {
    flex: 0.25,
    field: 'amount',
    minWidth: 100,
    headerName: 'amount',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.amount}</Typography>
  },
  {
    flex: 0.25,
    field: 'interest',
    minWidth: 100,
    headerName: 'interest',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.interest}</Typography>
  },
  {
    flex: 0.25,
    field: 'total',
    minWidth: 100,
    headerName: 'total',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{getTotal(row)}</Typography>
  },
  {
    flex: 0.25,
    field: 'monthly',
    minWidth: 100,
    headerName: 'monthly',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{getMonthly(row)}</Typography>
  },
  {
    flex: 0.25,
    field: 'months',
    minWidth: 100,
    headerName: 'months',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.months}</Typography>
  },
  {
    flex: 0.25,
    field: 'nextAt',
    minWidth: 100,
    headerName: 'nextAt',
    renderCell: ({ row }: CellType) => (
      <Typography sx={{ color: 'text.secondary' }}>{format(new Date(row.nextAt), 'MM/dd/yyyy')}</Typography>
    )
  },
  {
    flex: 0.25,
    field: 'startedAt',
    minWidth: 100,
    headerName: 'startedAt',
    renderCell: ({ row }: CellType) => (
      <Typography sx={{ color: 'text.secondary' }}>{format(new Date(row.startedAt), 'MM/dd/yyyy')}</Typography>
    )
  },
  {
    flex: 0.25,
    field: 'status',
    minWidth: 100,
    headerName: 'status',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.status}
        color={stausObj[row.status]}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  }
]

const PermissionsTable = () => {
  const { setLoading } = useContext(LoadingContext)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [item, setItem] = useState<Loan>({
    id: '',
    _id: '',
    purpose: '',
    userId: {},
    amount: 0,
    interest: 0,
    months: 0,
    status: '',
    nextAt: new Date(),
    startedAt: new Date()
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

  const [update, setUpdate] = useState<boolean>(false)

  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)

  const [confirmationOpen, setConfirmationOpen] = useState<boolean>(false)

  const handleClose = () => setConfirmationOpen(false)
  const handleOpen = () => setConfirmationOpen(true)

  const handleEditPlayer = (row: Loan) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }

  const onDeleteSubmit = async () => {
    const res = await deleteLoan(item._id)
    if (res.status) {
      toast.success('successfully deleted.')
      getData()
    }
    handleClose()
  }

  const handleDelete = async (row: Loan) => {
    handleOpen()
    setItem(row)
  }

  const getData = async () => {
    setLoading(true)
    const res = await getLoans(paginationModel)
    setLoading(false)
    if (res.status) {
      setData(res.data)
    }
  }

  const columns: GridColDef[] = [
    ...defaultColumns,
    {
      flex: 0.15,
      minWidth: 100,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleEditPlayer(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='error' onClick={() => handleDelete(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    }
  ]

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                LoanManage List
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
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

      <CreateLoan getData={getData} item={item} update={update} handleDialogToggle={handleDialogToggle} open={open} />
      <Dialog
        open={confirmationOpen}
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
