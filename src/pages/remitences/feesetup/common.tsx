import { Grid, Typography } from '@mui/material'
import PageHeader from 'src/@core/components/page-header'
import LocalFees from 'src/views/pages/feesetup/globalaccountFee'
import MonthlyFee from 'src/views/pages/feesetup/monthlyFee'

const CommonFee = () => {
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <PageHeader
            title={
              <Typography variant='h4' sx={{ mb: 1 }}>
                Fees Setup
              </Typography>
            }
            subtitle={<Typography sx={{ color: 'text.secondary' }}>Common service per country</Typography>}
          />
        </Grid>
        <MonthlyFee />
        <LocalFees />
      </Grid>
    </>
  )
}

export default CommonFee
