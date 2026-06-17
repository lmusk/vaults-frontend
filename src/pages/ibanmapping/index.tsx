// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import { FormControlLabel, MenuItem, Switch, Stack, Button, DialogContentText, DialogActions } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import toast from 'react-hot-toast'
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import {
  get_allPlayer,
  get_allGroup,
  create_ibanmapping,
  delete_ibangroup,
  get_ibanmappinglist,
  delete_ibanmapping
} from 'src/_api'
import { pageSizeOptions } from 'src/configs'
import { useRouter } from 'next/router'

interface IBANMappingItem {
  id: string
  playerId: any
  groupId: any
}

interface CellType {
  row: IBANMappingItem
}

const defaultColumns: GridColDef[] = [
  {
    flex: 0.1,
    field: 'name',
    minWidth: 200,
    headerName: 'Player',
    renderCell: ({ row }: CellType) => (
      <CustomChip
        rounded
        skin='light'
        size='small'
        label={row.playerId.username}
        sx={{ textTransform: 'capitalize' }}
      />
    )
  },
  {
    flex: 0.1,
    field: 'Group',
    minWidth: 200,
    headerName: 'Group name',
    renderCell: ({ row }: CellType) => (
      <CustomChip rounded skin='light' size='small' label={row.groupId.name} sx={{ textTransform: 'capitalize' }} />
    )
  }
]
const IbanMapping = () => {
  // ** State

  const router = useRouter()
  const { setLoading } = useContext(LoadingContext)
  const [ibanMappingItem, setIBANMappingItem] = useState<IBANMappingItem>({
    id: '',
    groupId: [],
    playerId: []
  })
  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })

  const [players, setPlayers] = useState<any[]>([])
  const [groups, setGroups] = useState<any[]>([])
  const [playerId, setPlayerId] = useState('')

  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const [groupId, setGroupId] = useState('')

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

  const handleChangePlayer = (event: ChangeEvent<HTMLInputElement>) => {
    setPlayerId(event.target.value)
  }
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [openadd, setOpenadd] = useState<boolean>(false)

  const handleDeleteManage = (row: IBANMappingItem) => {
    handleDialogToggle()
    setIBANMappingItem(row)
  }

  const handleDialogToggle = () => {
    setOpen(!open)
  }

  const handleAddDialogToggle = () => {
    setOpenadd(!openadd)
  }

  const createGroup = async () => {
    const rdata = await create_ibanmapping({
      param: { playerId: playerId, groupId: groupId },
      pagination: paginationModel
    })
    if (rdata.status) {
      setOpenadd(!openadd)
      toast.success('successfully created.')
      setData(rdata.data)
    } else {
    }
  }

  const deleteGroup = async () => {
    const rdata = await delete_ibanmapping({ _id: ibanMappingItem.id, pagination: paginationModel })
    if (rdata.status) {
      setOpen(!open)
      toast.success('successfully deleted.')
      setData(rdata.data)
    } else {
    }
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
          <IconButton color='error' onClick={() => handleDeleteManage(row)}>
            <Icon icon='tabler:trash' />
          </IconButton>
        </Box>
      )
    },

    ...defaultColumns
  ]

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await get_ibanmappinglist({ pagination: paginationModel })
    if (rdata.status) {
      setData(rdata.data)
    }

    const groupdata = await get_allGroup()
    if (groupdata.status) {
      if (groupdata.data.length == 0) {
        toast.error('There is NO IBANGroup')
        router.replace('/ibangroup')
        return;
      }
      setGroups(groupdata.data)
      setGroupId(groupdata.data[0].value)
    }

    const pdata = await get_allPlayer()
    if (pdata.status) {
      setPlayers(pdata.data)
      setPlayerId(pdata.data[0].value)
    }

    setLoading(false)
  }, [paginationModel])

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Stack direction='row'>
            <PageHeader
              title={
                <Typography variant='h4' sx={{ mb: 1 }}>
                  IBAN MAPPING
                </Typography>
              }
              subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
            />
            <Stack direction='row' alignItems='center'>
              <CustomTextField
                select
                sx={{ mx: '10px' }}
                placeholder='select player'
                onChange={handleChangePlayer}
                value={playerId}
              >
                {players.map((item: any, i) => (
                  <MenuItem value={item.value} key={i}>
                    {item.username}
                  </MenuItem>
                ))}
              </CustomTextField>
              <Button type='button' variant='contained' onClick={handleAddDialogToggle}>
                Create
              </Button>
            </Stack>
          </Stack>
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
            <DataGrid
              autoHeight
              rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
            />
            <Box display={'flex'} sx={{ padding: '0.5rem' }}>
              <Stack display={'flex'}>
                <CustomTextField
                  select
                  value={paginationModel.pageSize}
                  sx={{ display: 'flex' }}
                  onChange={e => {
                    setPaginationModel({ ...paginationModel, pageSize: Number(e.target.value) })
                  }}
                >
                  {pageSizeOptions &&
                    pageSizeOptions.map((item: any, i) => (
                      <MenuItem value={item} key={i}>
                        {item}
                      </MenuItem>
                    ))}
                </CustomTextField>
              </Stack>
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
        maxWidth='md'
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={handleDialogToggle}
        open={open}
      >
        <DialogTitle id='alert-dialog-title'>Are you sure?</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>It will be deleted from DB</DialogContentText>
        </DialogContent>
        <DialogActions className='dialog-actions-dense'>
          <Button color='error' onClick={handleDialogToggle}>
            Disagree
          </Button>
          <Button color='success' onClick={deleteGroup}>
            Agree
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog fullWidth maxWidth='md' onClose={handleAddDialogToggle} open={openadd}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            {'Create'}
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
            <Grid sx={{ width: '100%' }}>
              <CustomTextField
                fullWidth
                select
                sx={{ mx: '10px' }}
                placeholder='Select Group'
                onChange={e => {
                  setGroupId(e.target.value)
                }}
                value={groupId}
              >
                {groups.map((item: any, i) => (
                  <MenuItem value={item.value} key={i}>
                    {item.groupname}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          </Box>
          <Box className='demo-space-x' sx={{ justifyContent: 'center', display: 'flex' }}>
            <Button type='submit' variant='contained' onClick={createGroup}>
              Create
            </Button>
            <Button
              type='reset'
              variant='tonal'
              color='secondary'
              onClick={() => {
                handleAddDialogToggle()
              }}
            >
              Cancel
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default IbanMapping
