// ** React Imports
import React, { ChangeEvent, forwardRef, SyntheticEvent, useCallback, useContext, useEffect, useRef, useState } from 'react'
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
  Tooltip,
  FormControlLabel,
  Switch
} from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

import {  export_statement_client, get_statement_client, getAvailableDownload, update_statement_client } from 'src/_api'
import { LoadingContext } from 'src/context/LoadingContext'
import { StatementRowType } from 'src/_api/accountmanage/client_statements/type'
import { accountstatement, apidomain, clientaccountstatement_export } from 'src/configs'
import { Stack } from '@mui/system'
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import toast from 'react-hot-toast'

interface PickerProps {
  label?: string
  end: Date | number
  start: Date | number
}

interface CellType {
  row: StatementRowType
}

interface QueryType {
  bankDetail: string
  credit: string
  debit: string
  runningBalance: string
  trxDesp1: string
  trxDesp2: string
  clientVANumber: string
  uetrReference: string
  statementType: string
  dateFrom: DateType
  dateTo: DateType
  valueDateFrom: DateType
  valueDateTo: DateType
}


const AccountStatement = () => {
  // ** State
  
  const defaultColumns: GridColDef[] = [
    {
      flex: 0.15,
      minWidth: 150,
      sortable: false,
      field: 'FlaggedTRX',
      headerName: 'Flagged TRX',
      renderCell: ({ row }: CellType) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Tooltip placement='top' title='Enable Or Disable of Flagged Transactions.'>
            <FormControlLabel
              label=''
              control={<Switch checked={row.isFlagged} onChange={(e:any) => handleFlagged(e.target.checked, row)} />}
            />
          </Tooltip>
        </Box>
      )
    },
    {
      flex: 0.25,
      field: 'date',
      minWidth: 120,
      headerName: 'Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.date.toString()?.split('T')[0]}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'valueDate',
      minWidth: 120,
      headerName: 'Value Date',
      renderCell: ({ row }: CellType) => (
        <Typography sx={{ color: 'text.secondary' }}>{row.valueDate.toString()?.split('T')[0]}</Typography>
      )
    },
    {
      flex: 0.25,
      field: 'trxDesp1',
      minWidth: 250,
      headerName: 'Transaction Description 1',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.trxDesp1}</Typography>
    },
    
    {
      flex: 0.25,
      field: 'statementType',
      minWidth: 150,
      headerName: 'Statement Type',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.statementType}</Typography>
    },
    {
      flex: 0.25,
      field: 'ClientBankAccountName',
      minWidth: 250,
      headerName: 'Client Bank Account Name',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row && row['vaults-va'] && row['vaults-va'].length? row['vaults-va'][0].name:""}</Typography>
    },
    {
      flex: 0.25,
      field: 'clientVANumber',
      minWidth: 200,
      headerName: 'Client IBAN',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.clientVANumber}</Typography>
    },
    {
      flex: 0.25,
      field: 'uetrReference',
      minWidth: 350,
      headerName: 'UETR Reference',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.uetrReference}</Typography>
    },
    {
      flex: 0.25,
      field: 'trxDesp2',
      minWidth: 1200,
      headerName: 'Transaction Description 2',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.trxDesp2}</Typography>
    },
    {
      flex: 0.25,
      field: 'debit',
      minWidth: 100,
      headerName: 'Debit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.debit}</Typography>
    },
    {
      flex: 0.25,
      field: 'credit',
      minWidth: 100,
      headerName: 'Credit',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row.credit}</Typography>
    },
    {
      flex: 0.25,
      field: 'runningBalance',
      minWidth: 200,
      headerName: 'Running Balance',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.runningBalance}</Typography>
    },
    {
      flex: 0.25,
      field: 'bankDetail',
      minWidth: 300,
      headerName: 'Bank Account Detail',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.bankDetail}</Typography>
    },
    // {
    //   flex: 0.25,
    //   field: 'openingBalance',
    //   minWidth: 200,
    //   headerName: 'Opening Balance',
    //   renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.openingBalance}</Typography>
    // },
    // {
    //   flex: 0.25,
    //   field: 'ledgerBalance',
    //   minWidth: 200,
    //   headerName: 'Ledger Balance',
    //   renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.ledgerBalance}</Typography>
    // },
    // {
    //   flex: 0.25,
    //   field: 'availableBalance',
    //   minWidth: 200,
    //   headerName: 'Available Balance',
    //   renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{row?.availableBalance}</Typography>
    // }
  ]
  const { setLoading } = useContext(LoadingContext)
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)

  const [data, setData] = useState({
    data: [],
    totalCount: 0
  })
  const [query, setQuery] = useState<QueryType>({
    bankDetail: '',
    credit: '',
    debit: '',
    runningBalance: '',
    trxDesp1: '',
    trxDesp2: '',
    statementType: '',
    uetrReference: '',
    clientVANumber: '',
    dateFrom: subMonths(new Date(), 1),
    dateTo: new Date(),
    valueDateFrom: subMonths(new Date(), 1),
    valueDateTo: new Date(),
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

  const CustomInput = forwardRef((props: PickerProps, ref) => {
    const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
    const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
    const value = `${startDate}${endDate !== null ? endDate : ''}`

    return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
  })

  const handleFlagged = async (e:boolean,row: StatementRowType) => {
    setLoading(true)
    const rdata = await update_statement_client({params: {id: row?.id, isFlagged: e}, pagination: paginationModel, query})
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    } else {
      toast.error("Error")
    }
  }

  const handleInputVal = (event: any) => {
    setQuery({
      ...query,
      [event.target.name]: event.target.value
    })
  }
 
  const columns: GridColDef[] = [
   
    ...defaultColumns
  ]
  const options = ['Excel', 'Pdf']

  // ** States
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)

  // ** Ref
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await export_statement_client(options[index])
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

  const handleToggle = () => {
    setExportOpen(prevOpen => !prevOpen)
  }

  const resetHandle = async () => {
    setQuery({
      bankDetail: '',
      credit: '',
      debit: '',
      runningBalance: '',
      trxDesp1: '',
      trxDesp2: '',
      dateFrom: subMonths(new Date(), 1),
      dateTo: new Date(),
      valueDateFrom: subMonths(new Date(), 1),
      valueDateTo: new Date(),
      statementType: '',
      uetrReference: '',
      clientVANumber: '',
    })
  }

  const getData = useCallback( async () => {
    setLoading(true)
    const rdata = await get_statement_client({ pagination: paginationModel, query })
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
  },[paginationModel, query])

  const init = async () => {
    const rdata_ = await getAvailableDownload(clientaccountstatement_export)
    if (rdata_.status && rdata_.data) {
      setIsexportavailable(true)
    }
  }

  useEffect(() => {
    getData()
  }, [getData])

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
                Client Account Ledgers
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid sx={{ p: 5 }} container spacing={6}>
              <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker1'
                    startDate={query.dateFrom}
                    endDate={query.dateTo}
                    onChange={([start, end]) => {
                      setQuery({ ...query, dateFrom: start, dateTo: end })
                    }}
                    placeholderText='Click to filter by created at date'
                    customInput={
                      <CustomInput start={query.dateFrom as Date | number} end={query.dateTo as Date | number} />
                    }
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={3} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker2'
                    startDate={query.valueDateFrom}
                    endDate={query.valueDateTo}
                    onChange={([start, end]) => {
                      setQuery({ ...query, valueDateFrom: start, valueDateTo: end })
                    }}
                    placeholderText='Click to filter by value date'
                    customInput={
                      <CustomInput
                        start={query.valueDateFrom as Date | number}
                        end={query.valueDateTo as Date | number}
                      />
                    }
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.trxDesp1}
                  fullWidth
                  name='trxDesp1'
                  placeholder='Transaction Description1'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.trxDesp2}
                  fullWidth
                  name='trxDesp2'
                  placeholder='Transaction Description2'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.statementType}
                  fullWidth
                  name='statementType'
                  placeholder='Statement Type'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.clientVANumber}
                  fullWidth
                  name='clientVANumber'
                  placeholder='Client VA Number'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.uetrReference}
                  fullWidth
                  name='uetrReference'
                  placeholder='UETR Reference'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.debit}
                  fullWidth
                  name='debit'
                  placeholder='Enter Debit'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.credit}
                  fullWidth
                  name='credit'
                  placeholder='Enter Credit'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.runningBalance}
                  fullWidth
                  name='runningBalance'
                  placeholder='Running Balance'
                />
              </Grid>
              <Grid md={3} item>
                <CustomTextField
                  onKeyPress={e => {
                    if (e.which == 13) getData()
                  }}
                  onChange={handleInputVal}
                  value={query.bankDetail}
                  fullWidth
                  name='bankDetail'
                  placeholder='Bank Account Detail'
                />
              </Grid>
            </Grid>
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
              <Stack direction='row' gap={2}>
                <Button variant='outlined' onClick={() => getData()}>
                  Search
                </Button>
                <Button
                  variant='outlined'
                  onClick={resetHandle}
                >
                  Clear
                </Button>
              </Stack>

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
              // rows={data.data}
              columns={columns}
              disableRowSelectionOnClick
              hideFooterPagination={true}
              rows={data.data.map((row: any, index) => ({ ...row, id: row._id }))}
            />
            <Box sx={{ mb: 4 }}>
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

export default AccountStatement
