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

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Custom Component Import
import { Controller, useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'

import { useLoading } from 'src/hooks/useAuth'
import { edit_blacklist, get_blacklist } from 'src/_api/security'
import { MenuItem, SelectChangeEvent, Stack } from '@mui/material'
import { BlacklistRowType } from 'src/types/apps/securityType'
import { getPSPnames } from 'src/_api/payouttrx'

interface docData {
  username: string
  docname: string
}

interface QueryType {
  pspName: string
  userId: string
}

const schema = yup.object().shape({})

const defaultValues: docData = {
  username: '',
  docname: ''
}

interface CellType {
  row: BlacklistRowType
}

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8
const MenuProps = {
  PaperProps: {
    style: {
      width: 250,
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
    }
  }
}

const UserManage = () => {
  // ** States
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [query, setQuery] = useState<QueryType>({
    pspName: '',
    userId: ''
  })
  const [open, setOpen] = useState<boolean>(false)
  const [bankaccount, setBankaccount] = useState<string>('')
  const [bankaccountlist, setbankaccountlist] = useState<any>([])
  const [whitelistitem, setWhitelistitem] = useState<BlacklistRowType>({
    id: 0,
    username: '',
    bankaccount: null,
    userId: '',
    createdAt: '',
    pspName: []
  })

  const [pspNames, setPspNames] = useState<any[]>([])
  const [currentPSPNames, setCurrentPSPNames] = useState<string[]>([])

  const handlePSPChange = (event: SelectChangeEvent<unknown>) => {
    setCurrentPSPNames(event.target.value as string[])
  }

  const handleInputVal = (event: any) => setQuery({ ...query, [event.target.name]: event.target.value })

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
  } = useForm({
    defaultValues,
    mode: 'onChange',
    resolver: yupResolver(schema)
  })

  const handleEditPermission = (row: BlacklistRowType) => {
    setOpen(true)
    setWhitelistitem(row)
    setbankaccountlist(row.bankaccount ? row.bankaccount : [])
    setCurrentPSPNames(row.pspName ? row.pspName : [])
  }

  const onSubmit = async () => {
    handleDialogToggle()
    setLoading(true)
    const rdata = await edit_blacklist({
      data: {
        userId: whitelistitem.userId,
        bankaccount: bankaccountlist,
        pspName: currentPSPNames
      }
    })
    setLoading(false)
    if (rdata.status) {
      init()
      //   setData(rdata.data)
    }
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'actions',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={() => handleEditPermission(row)}>
              <Icon icon='tabler:edit' />
            </IconButton>
          </Box>
        )
      }
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'pspName',
      headerName: 'PSP Name'
    },
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'username',
      headerName: 'User Name'
    },
    {
      flex: 0.15,
      minWidth: 350,
      sortable: false,
      field: 'bank',
      headerName: 'Customer Bank Account Number',
      renderCell: ({ row }: CellType) => (
        <Stack spacing={1}>
          {row.bankaccount?.map((bankaccount: string, index: number) => (
            <Typography key={index}>
              {bankaccount} {index < row.bankaccount?.length - 1 && <span>, </span>}
            </Typography>
          ))}
        </Stack>
      )
    },

    {
      flex: 0.25,
      minWidth: 180,
      field: 'createdAt',
      headerName: 'Created At',
      renderCell: ({ row }: CellType) => row.createdAt?.split('T')[0]
    }
  ]

  const ondelete = (params: number) => {
    let conf = JSON.parse(JSON.stringify(bankaccountlist))
    conf.length === 1 ? conf.splice(params, 1) : conf.splice(params, 1)
    setbankaccountlist(conf)
  }

  const onaddbankaccount = () => {
    if (bankaccountlist.indexOf(bankaccount) === -1) {
      setbankaccountlist((prev: any) => {
        return [...prev, ...[bankaccount]]
      })
    }
  }

  const resetQuery = async () => {
    setQuery({
      pspName: '',
      userId: ''
    })
  }

  const init = async () => {
    setLoading(true)
    const rdata = await get_blacklist({ pagenation: paginationModel, query })
    const pspData = await getPSPnames(true)
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    if (pspData.status) {
      setPspNames(pspData.data)
    }
  }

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
                Black List
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={3} item>
                <CustomTextField
                  select
                  fullWidth
                  onChange={handleInputVal}
                  value={query.pspName}
                  name='pspName'
                  placeholder='Select PSP Name'
                >
                  {pspNames.map((item: any, index: number) => (
                    <MenuItem key={index} value={item.name}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid md={2} item display={'flex'}>
                <Button sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }} variant='outlined' onClick={resetQuery}>
                Clear
                </Button>
              </Grid>
            </Grid>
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

      <Dialog
        open={open}
        disableEscapeKeyDown
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
        onClose={() => setOpen(false)}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle id='alert-dialog-title'>Edit Blacklist</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container>
              <Grid item md={12} mb={4} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
                <CustomTextField
                  select
                  fullWidth
                  id='select-multiple-default'
                  label='PSP Names'
                  placeholder='PSP Names'
                  SelectProps={{ MenuProps, multiple: true, value: currentPSPNames, onChange: e => handlePSPChange(e) }}
                >
                  {pspNames.map((item: any, index: number) => (
                    <MenuItem key={index} value={item.name}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid item md={12} display={'flex'} alignItems={'center'} justifyContent={'space-between'}>
                <CustomTextField
                  onChange={(e: any) => setBankaccount(e.target.value)}
                  value={bankaccount}
                  label='bankaccount'
                  placeholder='bankaccount'
                />
                <Button size='small' onClick={onaddbankaccount} variant='contained'>
                  add
                </Button>
              </Grid>
              <Grid item md={12} marginTop={'1rem'}>
                <Box>
                  {bankaccountlist.map((bankaccount: string, index: number) => (
                    <Stack key={index} flexDirection={'row'} justifyContent={'space-between'} padding={'0.8rem'}>
                      <Stack>{bankaccount}</Stack>
                      <Button onClick={() => ondelete(index)} size='small' variant='contained'>
                        Del
                      </Button>
                    </Stack>
                  ))}
                </Box>
              </Grid>
            </Grid>
            <Box className='demo-space-x' sx={{ '& > :last-child': { mr: '0 !important' } }}>
              <Button type='submit' variant='contained'>
                Update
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
