// ** React Imports
import { ChangeEvent, forwardRef, ReactNode, SyntheticEvent, useEffect, useRef, useState } from 'react'
// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'
import {
  ButtonGroup,
  ClickAwayListener,
  Dialog,
  DialogContent,
  DialogTitle,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Stack
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomTextField from 'src/@core/components/mui/text-field'

import { getAvailableDownload, getAPIlog, exportAPIlog } from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'
//individually external file.
import { apiRowType } from 'src/types/apps/apiAnalysisType'
import { apidomain, apiAnalysis } from 'src/configs'

// ** Third Party Imports
import format from 'date-fns/format'
import { subMonths } from 'date-fns'
import DatePicker from 'react-datepicker'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { getDigit9Codes, getPSPnames } from 'src/_api/payouttrx'

interface PickerProps {
  label?: string
  end: Date
  start: Date
}

type queryType = {
  createdAtFrom: Date
  createdAtTo: Date
  reqUrl: string
  pspName: string
}

interface CellType {
  row: apiRowType
}

const labels: any = {
  pspName: 'PSP Name',
  reqUrl: 'API Request URL',
  reqData: 'API Request sent to PSP',
  vaultCallbackURL: 'Vaults Callback URL',
  resData: 'API Response sent from PSP',
  createdAt: 'API Request Created Timestamp'
}

const CustomInput = forwardRef((props: PickerProps, ref) => {
  const startDate = `${format(props.start, 'MM/dd/yyyy')} - `
  const endDate = props.end !== null ? format(props.end, 'MM/dd/yyyy') : null
  const value = `${startDate}${endDate !== null ? endDate : ''}`
  return <CustomTextField fullWidth inputRef={ref} label={props.label || ''} {...props} value={value} />
})

const UserManage = () => {
  // ** States
  const { setLoading } = useLoading()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [data, setData] = useState({ data: [], totalCount: 0 })
  const [codes, setCodes] = useState<any>({})
  const [pspData, setPspData] = useState<any[]>([])

  const [selectedRow, setSelectedRow] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  //export
  const [exportopen, setExportOpen] = useState<boolean>(false)
  const [selectedIndex, setSelectedIndex] = useState<number>(1)
  const options = ['Excel', 'Pdf']
  const [isexportavailable, setIsexportavailable] = useState<boolean>(false)
  const anchorRef = useRef<HTMLDivElement | null>(null)

  const [query, setQuery] = useState<queryType>({
    reqUrl: '',
    pspName: '',
    createdAtFrom: subMonths(new Date(), 1),
    createdAtTo: new Date()
  })

  const handleDateRangeChange = (dates: any) => {
    const [start, end] = dates
    setQuery({ ...query, createdAtFrom: start, createdAtTo: end })
  }

  const handleInput = (e: any) => setQuery({ ...query, [e.target.name]: e.target.value })

  const handleMenuItemClick = async (event: SyntheticEvent, index: number) => {
    setSelectedIndex(index)
    setExportOpen(false)
    setLoading(true)
    const rdata = await exportAPIlog(options[index])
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

  const handleRowClick = (params: any) => {
    setSelectedRow(params.row) // Capture the clicked row data
    setIsModalOpen(true) // Open the modal
  }

  // Close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedRow(null)
  }

  const columns: GridColDef[] = [
    {
      flex: 0.15,
      field: 'id',
      minWidth: 300,
      headerName: 'API Request ID',
      renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.id)}</Typography>
    },
    ...Object.keys(labels).map(key => {
      let header: {
        flex: number
        minWidth: number
        filterable: boolean
        field: keyof apiRowType
        headerName: string
        renderCell?: (params: { row: apiRowType }) => string | undefined | ReactNode
      } = {
        flex: 0.25,
        minWidth: 300,
        filterable: false,
        field: key as keyof apiRowType,
        headerName: labels[key as keyof apiRowType] as string
      }
      if (key == 'createdAt') header.renderCell = ({ row }: CellType) => row.createdAt?.toString().split('.')[0]
      if (key == 'reqData') header.renderCell = ({ row }: CellType) => JSON.stringify(row.reqData)
      return header
    })
  ]

  const resetHandle = async () => {
    setQuery({
      reqUrl: '',
      pspName: '',
      createdAtFrom: subMonths(new Date(), 1),
      createdAtTo: new Date()
    })
    setLoading(true)
    let rdata = await getAPIlog({
      pagenation: paginationModel,
      query: {
        reqUrl: '',
        pspName: '',
        createdAtFrom: subMonths(new Date(), 1),
        createdAtTo: new Date()
      }
    })
    setLoading(false)
    if (rdata.status) {
      rdata.data.data.map(
        (row: apiRowType, index: number) =>
          (rdata.data.data[index].no = rdata.data.totalCount - rdata.data.page * rdata.data.limit - index)
      )
      setData(rdata.data)
    }
  }

  const init = async () => {
    setLoading(true)
    let rdata = await getAPIlog({ pagenation: paginationModel, query })

    let codeData = await getDigit9Codes()
    let pspData = await getPSPnames(true)
    setLoading(false)
    if (rdata.status) {
      setData(rdata.data)
    }
    if (codeData.status) {
      setCodes(codeData.data.data)
    }
    if (pspData.status) {
      setPspData(pspData.data)
    }
  }

  useEffect(() => {
    getAvailableDownload(apiAnalysis).then(rdata_ => {
      if (rdata_.status && rdata_.data) setIsexportavailable(true)
    })
  }, [])

  useEffect(() => {
    init()
  }, [query.createdAtTo, paginationModel])

  interface LogData {
    sending_country_code: string
    sending_currency_code: string
    receiving_country_code: string
    receiving_currency_code: string
    sending_amount: number
    receiving_mode: string
    iso_code: string
    type: string
    instrument: string
  }

  // const renderLogData = (logData: LogData) => {
  //   return Object.entries(logData).map(([key, value], index) => (
  //     <Grid container key={index} style={{ marginBottom: '8px' }}>
  //       <Grid item xs={6}>
  //         {key}
  //       </Grid>
  //       <Grid item xs={6} style={{ fontWeight: 'bold' }}>
  //         {value}
  //       </Grid>
  //     </Grid>
  //   ))
  // }

  type RecursiveObject = {
    [key: string]: string | number | RecursiveObject | RecursiveObject[] // Add more types if necessary
  }

  const handleVariable = (data: string) => {
    try {
      const parsed = JSON.parse(data)
      return parsed
    } catch (error) {
      return data
    }
  }

  const renderLogData = (logData: RecursiveObject): JSX.Element[] => {
    const renderItem = (item: RecursiveObject, keyPrefix: string = ''): JSX.Element[] =>
      Object.entries(item).map(([key, value], index) => {
        const fullKey = `${keyPrefix}${key}`

        // Check if value is an object and not null or an array
        if (typeof value === 'object' && value !== null && !(value instanceof Array)) {
          return (
            <Grid container key={fullKey} style={{ marginBottom: '8px', paddingLeft: '20px' }}>
              <Grid item xs={12} style={{ fontWeight: 'bold' }}>
                {key}:
              </Grid>
              <Grid container style={{ paddingLeft: '20px' }}>
                {renderItem(value as RecursiveObject, `${fullKey}.`)}
              </Grid>
            </Grid>
          )
        } else if (Array.isArray(value)) {
          return (
            <Grid container key={fullKey} style={{ marginBottom: '8px', paddingLeft: '20px' }}>
              <Grid item xs={12} style={{ fontWeight: 'bold' }}>
                {key}:
              </Grid>
              <Grid container style={{ paddingLeft: '20px' }}>
                {value.map((subValue, idx) => (
                  <Grid container key={`${fullKey}.${idx}`} style={{ marginBottom: '8px' }}>
                    <Grid item xs={6} style={{ fontWeight: 'bold' }}>
                      {typeof subValue === 'object' && subValue !== null
                        ? renderItem(subValue as RecursiveObject, `${fullKey}.${idx}.`)
                        : String(subValue)}
                    </Grid>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          )
        } else {
          return (
            <Grid container key={fullKey} style={{ marginBottom: '8px' }}>
              <Grid item xs={6}>
                {key}
              </Grid>
              <Grid item xs={6} style={{ fontWeight: 'bold' }}>
                {key == 'id_code'
                  ? codes.id_types.filter((item: any) => item.code == value)[0]?.name
                  : value?.toString() || ''}
              </Grid>
            </Grid>
          )
        }
      })

    return renderItem(logData)
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                API Analysis
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}></Typography>}
          />
        </Grid>
        <Grid item xs={12}>
          <Card>
            <Grid container pt={10} pl={3} display='flex' justifyContent={'space-between'}>
              <Grid md={2} pr={10} item>
                <DatePickerWrapper>
                  <DatePicker
                    selectsRange
                    id='date-range-picker'
                    selected={query.createdAtFrom}
                    startDate={query.createdAtFrom}
                    endDate={query.createdAtTo}
                    onChange={handleDateRangeChange}
                    shouldCloseOnSelect={false}
                    popperPlacement={'bottom-start'}
                    customInput={<CustomInput start={query.createdAtFrom as Date} end={query.createdAtTo as Date} />}
                  />
                </DatePickerWrapper>
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  select
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  placeholder={'PSP Name'}
                  value={query.pspName}
                  name={'pspName'}
                >
                  {pspData.map((item: any, index: number) => (
                    <MenuItem key={index} value={item.name} style={{ textTransform: 'capitalize' }}>
                      {item.name}
                    </MenuItem>
                  ))}
                </CustomTextField>
              </Grid>
              <Grid md={2} pr={10} item>
                <CustomTextField
                  onKeyDown={(e: any) => {
                    if (e.which == 13) init()
                  }}
                  fullWidth
                  sx={{ mb: 4 }}
                  onChange={handleInput}
                  value={query.reqUrl}
                  placeholder={'API Request URL'}
                  name={'reqUrl'}
                />
              </Grid>
              <Grid md={2} pr={10} item>
                <Button sx={{ mb: 2, float: 'left', ml: 4 }} variant='outlined' onClick={() => init()}>
                  Search
                </Button>
                <Button sx={{ mb: 2, float: 'left', mr: 'auto', ml: 4 }} variant='outlined' onClick={resetHandle}>
                Clear
                </Button>
              </Grid>
              <Grid md={2} item>
                {isexportavailable ? (
                  <ButtonGroup variant='contained' ref={anchorRef} aria-label='split button'>
                    <Button onClick={handleToggle}>{'EXPORT'}</Button>
                    <Button
                      sx={{ px: '0' }}
                      aria-haspopup='menu'
                      aria-label='select merge strategy'
                      aria-expanded={exportopen ? 'true' : undefined}
                      aria-controls={exportopen ? 'split-button-menu' : undefined}
                    >
                      <Icon onClick={handleToggle} icon='tabler:chevron-down' />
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
              </Grid>
            </Grid>
            <DataGrid
              onRowClick={handleRowClick}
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

      <Dialog open={isModalOpen} fullWidth maxWidth='md' onClose={handleCloseModal}>
        {/* <DialogTitle>Detail of API REQUESTED</DialogTitle> */}
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Detail of API REQUESTED
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ mb: 5 }}>
          {selectedRow && (
            <Stack gap={3} sx={{ mt: 2 }}>
              <Grid container>
                <Grid item xs={4}>
                  PSP NAME
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.pspName}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Request URL
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.reqUrl}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  API Request sent to PSP
                </Grid>
                <Grid item xs={8}>
                  {typeof selectedRow.reqData == 'object' ? renderLogData(selectedRow.reqData) : selectedRow.reqData}
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  API Response sent from PSP
                </Grid>
                <Grid item xs={8}>
                  {typeof handleVariable(selectedRow.resData) == 'object' ? renderLogData(handleVariable(selectedRow.resData)) : selectedRow.resData }
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4}>
                  Vaults Callback URL
                </Grid>
                <Grid item xs={8}>
                  {selectedRow.vaultCallbackURL}
                </Grid>
              </Grid>
              {/* Add more fields here if needed */}
            </Stack>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}

export default UserManage
