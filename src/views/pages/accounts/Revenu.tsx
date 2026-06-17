// ** MUI Imports
import { CardContent, Card, CardHeader, Stack } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import { Avatar, Grid } from '@mui/material'
import CardStatsWithAreaChart from 'src/@core/components/card-statistics/card-stats-with-area-chart'
import { revenuProps } from 'src/pages/home'

interface Props { 
  revenuData: revenuProps
}

const Revenue = ({revenuData }: Props) => {
  // ** Hook
  const theme = useTheme()

  return (
    <>
      <Card>
        <CardHeader title='Revenue' />
        <CardContent sx={{ pb: 0 }}>
          <Grid sx={{ display: "flex", justifyContent: "space-between" }} container spacing={3}>
            <Grid item xs={11.6} lg={2} sm={5.6}>
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  borderStyle: 'dashed',
                  borderColor: theme.palette.primary.main,
                  padding: 3,
                  height: '80%',
                  justifyContent: 'space-between'
                }}
              >
                <CardStatsWithAreaChart
                  stats={revenuData.Total_ledger_balance.toFixed(0)}
                  chartColor='success'
                  avatarColor='success'
                  title='Total Ledger Balance'
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: [6, 35, 25, 61, 32, 84, 70] }]}
                />
              </Stack>
            </Grid>
            <Grid item xs={11.6} lg={2} sm={5.6}>
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  borderStyle: 'dashed',
                  borderColor: theme.palette.primary.main,
                  padding: 3,
                  height: '80%',
                  justifyContent: 'space-between'
                }}
              >
                <CardStatsWithAreaChart
                  stats='0'
                  chartColor='secondary'
                  avatarColor='secondary'
                  title='Total Payins '
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: [6, 35, 25, 61, 32, 84, 70] }]}
                />
              </Stack>
            </Grid>
            <Grid item xs={11.6} lg={2} sm={5.6}>
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  borderStyle: 'dashed',
                  borderColor: theme.palette.primary.main,
                  padding: 3,
                  height: '80%',
                  justifyContent: 'space-between'
                }}
              >
                <CardStatsWithAreaChart
                  stats='0'
                  chartColor='warning'
                  avatarColor='warning'
                  title='Total Payouts'
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: [6, 35, 25, 61, 32, 84, 70] }]}
                />
              </Stack>
            </Grid>
            <Grid item xs={11.6} lg={2} sm={5.6}>
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  borderStyle: 'dashed',
                  borderColor: theme.palette.primary.main,
                  padding: 3,
                  height: '80%',
                  justifyContent: 'space-between'
                }}
              >
                <CardStatsWithAreaChart
                  stats='0'
                  chartColor='primary'
                  avatarColor='primary'
                  title=' Bank commision'
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: [6, 35, 25, 61, 32, 84, 70] }]}
                />
              </Stack>
            </Grid>
            <Grid item xs={11.6} lg={2} sm={5.6}>
              <Stack
                sx={{
                  borderWidth: 1,
                  alignItems: 'left',
                  borderRadius: '10px',
                  rowGap: 5,
                  borderStyle: 'dashed',
                  borderColor: theme.palette.primary.main,
                  padding: 3,
                  height: '80%',
                  justifyContent: 'space-between'
                }}
              >
                <CardStatsWithAreaChart
                  stats='0'
                  chartColor='info'
                  avatarColor='info'
                  title=' Commission for Platform '
                  avatarIcon='tabler:credit-card'
                  chartSeries={[{ data: [6, 35, 25, 61, 32, 84, 70] }]}
                />
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default Revenue
