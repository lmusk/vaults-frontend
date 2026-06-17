// ** React Imports
import { ChangeEvent, useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { DataGrid, GridColDef } from '@mui/x-data-grid'
import Pagination from '@mui/material/Pagination'

// ** Custom Components Imports
import PageHeader from 'src/@core/components/page-header'

// ** Types Imports
import { VolumeplanType } from 'src/types/apps/volumesplan'

// ** Custom Component Import
import { LoadingContext } from 'src/context/LoadingContext'
// ** API Imports
import { get_volumes, load_volumes } from 'src/_api'
import IconifyIcon from 'src/@core/components/icon'
import toast from 'react-hot-toast'

interface CellType {
    row: VolumeplanType
}
const defaultColumns: GridColDef[] = [
    {
        flex: 0.1,
        field: 'Name',
        minWidth: 200,
        headerName: 'Name',
        renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.name)}</Typography>
    },
    
    {
        flex: 0.1,
        field: 'Location',
        minWidth: 200,
        headerName: 'location',
        renderCell: ({ row }: CellType) => <Typography sx={{ color: 'text.secondary' }}>{String(row.location)}</Typography>
    },
    
]
const VolumePlan = () => {
    // ** State

    const { setLoading } = useContext(LoadingContext)
    const [data, setData] = useState({
        data: [],
        totalCount: 0,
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
    // ** State 
    const columns: GridColDef[] = [
      
        ...defaultColumns
    ]

    const init = useCallback(async () => {
        setLoading(true)
        const rdata = await get_volumes({pagenation:paginationModel});
        setLoading(false)
        if (rdata.status) {
            setData(rdata.data)
        }

    }, [paginationModel])

    useEffect(() => {
        init()
    }, [init])

    const load = useCallback(async () => {
        let rdata = await load_volumes()
        if (rdata.status) {
            toast.success("successfully reloaded volumeplans")
        }
    }, [])
        
    // useEffect(() => {
    //     load()
    // },[load])

    return (
        <>
            <Grid container spacing={6}>
                <Grid item xs={12}>
                    <PageHeader
                        title={
                            <Typography variant='h4' sx={{ mb: 1 }}>
                                Volume Manage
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
                                    load()
                                    // handleDialogToggle()
                                }}
                            >
                                ReLoad Location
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

        </>
    )
}

export default VolumePlan
