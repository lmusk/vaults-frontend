// ** React Imports
import { ChangeEvent, useContext, useEffect, useState } from 'react'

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

// ** Types Imports
// import { RootState, AppDispatch } from 'src/store'

// ** Types

// ** Custom Component Import

import { create_player, delete_player, get_admins, get_players, update_player } from 'src/_api'
import { WalletType, statusOptions } from 'src/configs'
import toast from 'react-hot-toast'
import { DialogActions, DialogContentText, InputAdornment, MenuItem } from '@mui/material'
import { PlayerRowType, createPlayerParams, updatePlayerParams } from 'src/types/apps/playerTypes'
import { ThemeColor } from 'src/@core/layouts/types'
import CustomChip from 'src/@core/components/mui/chip'
import { LoadingContext } from 'src/context/LoadingContext'
import CreatePlayer from './createplayer'
import BalanceChange from './balancechange'
import RepasswordComponent from './restpasword'

interface CellType {
  row: PlayerRowType
}

interface UserStatusType {
  [key: string]: ThemeColor
}

const userStausObj: UserStatusType = {
  allow: 'success',
  pending: 'info',
  block: 'error',
  ipblock: 'warning',
  ipsuspense: 'warning'
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.25,
    field: 'id',
    minWidth: 100,
    headerName: 'id',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.id)}</Typography>
  },
  {
    flex: 0.25,
    field: 'username',
    minWidth: 100,
    headerName: 'username',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.username}</Typography>
  },
  {
    flex: 0.25,
    field: 'email',
    minWidth: 100,
    headerName: 'email',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.email}</Typography>
  },
  {
    flex: 0.25,
    field: 'mobilenumber',
    minWidth: 100,
    headerName: 'mobilenumber',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.mobilenumber}</Typography>
  },
  {
    flex: 0.25,
    field: 'balance',
    minWidth: 100,
    headerName: 'balance',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.balance}</Typography>
  },
  {
    flex: 0.25,
    field: 'currency_id',
    minWidth: 100,
    headerName: 'currency',
    renderCell: ({ row }: CellType) => {
      return (
        <CustomChip
          rounded
          skin='light'
          size='small'
          label={row.currencyid && row.currencyid.currency}
          color={'info'}
          sx={{ textTransform: 'capitalize' }}
        />
      )
    }
  },
  {
    flex: 0.25,
    field: 'firstname',
    minWidth: 100,
    headerName: 'firstname',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.firstname}</Typography>
  },
  {
    flex: 0.25,
    field: 'lastname',
    minWidth: 100,
    headerName: 'lastname',
    renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.lastname}</Typography>
  },
  {
    flex: 0.25,
    field: 'role',
    minWidth: 100,
    headerName: 'Role',
    renderCell: ({ row }: CellType) => {
      return (
        <CustomChip
          rounded
          skin='light'
          size='small'
          label={row.permissionplayerid && row.permissionplayerid.title}
          color={'info'}
          sx={{ textTransform: 'capitalize' }}
        />
      )
    }
  },
  {
    flex: 0.25,
    field: 'status',
    minWidth: 100,
    headerName: 'status',
    renderCell: ({ row }: CellType) => {
      return (
        <CustomChip
          rounded
          skin='light'
          size='small'
          label={row.status}
          color={userStausObj[row.status]}
          sx={{ textTransform: 'capitalize' }}
        />
      )
    }
  }
]

const PermissionsTable = () => {
  // ** State

  const { setLoading } = useContext(LoadingContext)

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [type, setType] = useState<string>("")

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [admins, setAdmins] = useState([])

  const [item, setItem] = useState<PlayerRowType>({
    username: '',
    email: '',
    password: '',
    firstname: '',
    lastname: '',
    mobilenumber: '',
    balance: '',
    status: '',
    joinDevice: '',
    permissionplayerid: {},
    currencyid: {},
    id: 0,
    _id: ''
  })
  const [restpassOpen, setRestpassOpen] = useState<boolean>(false)

  const handleResetpasswordToggole = () => setRestpassOpen(!restpassOpen)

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
  const [update, setUpdate] = useState<boolean>(false)
  const [balanceOpen, setBalanceOpen] = useState<boolean>(false)

  const [open, setOpen] = useState<boolean>(false)
  const handleDialogToggle = () => setOpen(!open)

  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)

  const handleClose = () => setConfirmationopen(false)

  const handleBalanceDialogue = () => setBalanceOpen(false)

  const handleEditPlayer = (row: PlayerRowType) => {
    setOpen(true)
    setItem(row)
    setUpdate(true)
  }

  const handleDepositWithdraw = (row: PlayerRowType, type: string) => {
    setItem(row)
    setBalanceOpen(true)
    setType(type)

  }

  const onDeleteSubmit = async () => {
    const rdata = await delete_player({ _id: item._id, pagenation: paginationModel })
    if (rdata.status) {
      toast.success('successfully deleted.')
      setData(rdata.data)
    }
    handleClose()
  }

  const handleRestpasswordPermission = (row: PlayerRowType) => {
    setItem(row)
    handleResetpasswordToggole()
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 210,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => handleEditPlayer(row)}>
            <Icon icon='tabler:edit' />
          </IconButton>
          <IconButton color='success' onClick={() => handleDepositWithdraw(row, WalletType.DEPOSIT)}>
            <span>D</span>
          </IconButton>
          <IconButton color='error' onClick={() => handleDepositWithdraw(row, WalletType.WITHDRAW)}>
            <span>W</span>
          </IconButton>
          <IconButton onClick={() => handleRestpasswordPermission(row)}>
            <Icon icon='tabler:lock' />
          </IconButton>
        </Box>
      )
    },
    ...defaultColumns
  ]

  const init = async () => {
    setLoading(true)
    const rdata = await get_players({ pagenation: paginationModel })
    setLoading(false)

    if (rdata.status) {
      setData(rdata.data)
    }
  }

  const load_admins = async () => {
    const rdata = await get_admins()
    if (rdata.status) {
      setAdmins(rdata.data)
    }
  }

  useEffect(() => {
    init()
  }, [paginationModel])

  useEffect(() => {
    load_admins()
  }, [])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Operator Manage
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
                Add Player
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

      <CreatePlayer
        admins={admins}
        paginationModel={paginationModel}
        setData={setData}
        item={item}
        update={update}
        handleDialogToggle={handleDialogToggle}
        open={open}
      />
      <BalanceChange
        handleBalanceDialogue={handleBalanceDialogue}
        balanceOpen={balanceOpen}
        paginationModel={paginationModel}
        setData={setData}
        item={item}
        type={type}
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
      <RepasswordComponent setOpen={setRestpassOpen} open={restpassOpen} item={item} />
    </>
  )
}

export default PermissionsTable
