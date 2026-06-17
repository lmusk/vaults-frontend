// ** React Imports
import React, {
  ChangeEvent,
  forwardRef,
  SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react'
// ** MUI Imports
import {
  Box,
  Card,
  Grid,
  Button,
  Typography,
  Popper,
  Grow,
  ClickAwayListener,
  MenuList,
  MenuItem,
  Paper,
  ButtonGroup,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  IconButton,
  DialogContentText,
  ListItem,
  ListItemText,
  List,
  FormControlLabel,
  Switch,
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import CustomChip from 'src/@core/components/mui/chip'
import FileUploaderRestrictions from '../../kycmanager/uploadComponent/uploadcomponent'
import * as XLSX from 'xlsx'


// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'
import format from 'date-fns/format'
import CustomTextField from 'src/@core/components/mui/text-field'
import { Stack } from '@mui/system'
import { LoadingContext } from 'src/context/LoadingContext'


import { useTheme } from '@mui/material/styles'
import { FlaggedTransactionRowType } from 'src/_api/kyt/typte'
import { get_flagged_transactions } from 'src/_api/kyt'

interface CellType {
  row: FlaggedTransactionRowType
}


const FlaggedTransaction = () => {
  // ** State
  const theme = useTheme()
  const { setLoading } = useContext(LoadingContext)

  const [data, setData] = useState({
    data: [],
    totalCount: 3
  })
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  const columns: GridColDef[] = [
    {
      flex: 0.25,
      field: 'date',
      minWidth: 80,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.date ? theme.palette.primary.main : "" }}>{String(row.date)}</Typography>)
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 80,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.valueDate ? theme.palette.primary.main : "" }}>{String(row.valueDate)}</Typography>)
    },
    {
      flex: 0.25,
      field: 'vaName',
      minWidth: 80,
      headerName: 'VA Name',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.va_account_name ? theme.palette.primary.main : "" }}>{row.va_account_name}</Typography>)
    },
    {
      flex: 0.25,
      field: 'vaNumber',
      minWidth: 80,
      headerName: 'VA Number',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.va_account_number ? theme.palette.primary.main : "" }}>{row.va_account_number}</Typography>)
    },
    {
      flex: 0.25,
      field: 'flagged_transaction_id',
      minWidth: 80,
      headerName: 'Flagged Transaction ID',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.flagged_transactionid ? theme.palette.primary.main : "" }}>{row.flagged_transactionid}</Typography>)
    },
    {
      flex: 0.25,
      field: 'flagged_status',
      minWidth: 80,
      headerName: 'Flagged Status',
      renderCell: ({ row }: CellType) => (<Typography sx={{ color: row.flagged_transactionid ? theme.palette.primary.main : "" }}>{row.flagged_transactionid}</Typography>)
    },
    {
      flex: 0.25,
      minWidth: 350,
      field: 'upload',
      headerName: 'Actions',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }} gap={5}>
          <CustomChip
            icon={<Icon icon='tabler:upload' />}
            rounded
            skin='light'
            size='small'
            label='upload'
            color={'success'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
          // onClick={() => handleEditPermission(row)}
          />
          <CustomChip
            icon={<Icon icon='tabler:eye' />}
            rounded
            // disabled={!row.doc_filename}
            skin='light'
            size='small'
            label='view'
            color={'warning'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
          // onClick={() => viewDoc(row.doc_filename, row.docname)}
          />
          <CustomChip
            icon={<Icon icon='tabler:download' />}
            rounded
            // disabled={isSuperAdmin(user?.permissionId._id) && !row.doc_filename}
            skin='light'
            size='small'
            label='download'
            color={'info'}
            sx={{ textTransform: 'capitalize', cursor: 'pointer' }}
          // onClick={() => downloadTemplate(isSuperAdmin(user?.permissionId._id) ? row.doc_filename : 'Vaults Business Master Services Agreement (MSA).pdf')}
          />
        </Box>
      )
    },
  ]

  const handleChange = (event: ChangeEvent<unknown>, value: number) => {
    if (value as number - 1 >= 0) {
      setPaginationModel(prev => {
        return {
          ...prev,
          page: (value as number) - 1
        }
      })
    }
  }

  const init = useCallback(async () => {
    const tempData: any = [
      {
        id: 1111,
        date: '2025-02-19',
        valueDate: '2025-02-19',
        va_account_name: 'Test VA Name',
        va_account_number: 'Test VA Number',
        flagged_transactionid: 'Flagged Transaction ID',
        flaggedStatus: 'Flagged Status',
        upload: ''

      },
      {
        id: 1112,
        date: '2025-02-19',
        valueDate: '2025-02-19',
        va_account_name: 'Test VA Name',
        va_account_number: 'Test VA Number',
        flagged_transactionid: 'Flagged Transaction ID',
        flaggedStatus: 'Flagged Status',
        upload: ''

      },
      {
        id: 1113,
        date: '2025-02-19',
        valueDate: '2025-02-19',
        va_account_name: 'Test VA Name',
        va_account_number: 'Test VA Number',
        flagged_transactionid: 'Flagged Transaction ID',
        flaggedStatus: 'Flagged Status',
        upload: ''

      }
    ]
    // setData({ ...data, data: tempData })

    // const rdata = await get_flagged_transactions({ pagination: paginationModel })
  }, [])

  useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xl={12} xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Flagged Transactions
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <DataGrid
              autoHeight
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
              rows={data.data}
              getRowId={row => row.id}
            />
            <Box sx={{ padding: "0.5rem" }} >
              <Pagination
                count={Math.ceil(data.totalCount / paginationModel.pageSize)}
                page={paginationModel.page + 1}
                onChange={handleChange}
              />
            </Box>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default FlaggedTransaction