import { Button, Card, CardContent, Grid, Menu, MenuItem, Stack } from '@mui/material'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import { useCallback, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import CustomTextField from 'src/@core/components/mui/text-field'
import { create_vaults_api_data, get_vaults_api_data } from 'src/_api'
import { VAULTS_API_TYPE } from 'src/configs'
import { LoadingContext } from 'src/context/LoadingContext'

const ApiKeys = () => {
  const { setLoading } = useContext(LoadingContext);
  const [rowData, setRowData] = useState<any[]>([]);
  const [type, setType] = useState<string>('');

  const columns: GridColDef[] = [
    {
      flex: 0.2,
      field: 'app_id',
      minWidth: 200,
      headerName: 'App ID'
    },
    {
      flex: 0.2,
      field: 'app_secret',
      minWidth: 200,
      headerName: 'App Secret'
    },
    {
      flex: 0.2,
      field: 'type',
      minWidth: 200,
      headerName: 'App Type'
    }
  ]

  const init = useCallback(async () => {
    setLoading(true)
    const rdata = await get_vaults_api_data()
    setLoading(false)
    if (rdata.status) {
        setRowData(rdata.data)
    }
  }, [])

  useEffect(() => {
    init()
  }, [])

  const handleTypeChange = (e: any) => {
    setType(e.target.value)
  }

  const handleClickCreateKey = async() => {
    if(type == '') {
        toast.error('Select the App type correctly')
        return
    }
    setLoading(true);
    const rdata = await create_vaults_api_data(type);
    if (rdata.status) {
        toast.success('Created APP keys successfully')
        init()
    } else toast.error(rdata.message)
    setLoading(false);
  }
  return (
    <Card>
      <CardContent>
        <Grid container sx={{ mb: 10, alignItems: 'end' }} gap={5}>
          <Grid md={2} item>
            <CustomTextField
              onChange={handleTypeChange}
              value={type}
              name='currency'
              placeholder='Currency'
              select
              fullWidth
              label='Select the APP type'
            >
              {Object.keys(VAULTS_API_TYPE).map((key: string, index) => (
                <MenuItem key={index} value={VAULTS_API_TYPE[key]}>
                  {VAULTS_API_TYPE[key]}
                </MenuItem>
              ))}
            </CustomTextField>
          </Grid>
          <Grid item>
            <Button sx={{ width: 'fit-content' }} variant='contained' onClick={handleClickCreateKey}>
              Create Key
            </Button>
          </Grid>
        </Grid>
        <Stack>
          <DataGrid
            autoHeight
            rows={rowData}
            columns={columns}
            disableRowSelectionOnClick
            hideFooterPagination={true}
          />
        </Stack>
      </CardContent>
    </Card>
  )
}

export default ApiKeys
