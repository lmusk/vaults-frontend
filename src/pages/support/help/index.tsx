import * as React from 'react'
import { Stack, Grid, Typography } from '@mui/material'
import HelpHeroSearch from 'src/views/pages/support/help/HeroSearch'
import HelpProductInfo from 'src/views/pages/support/help/ProducInfo'
import HelpPopularArticles from 'src/views/pages/support/help/PopularArticles'
import PageHeader from 'src/@core/components/page-header'
import { getAvailableDownload } from 'src/_api'
import { productbtndownload } from 'src/configs'

export default function Help() {

  const [isdownloadavailable, setIsdownloadavailable] = React.useState<boolean>(false)

  const init = React.useCallback(async () => {
    const rdata_ = await getAvailableDownload(productbtndownload)
    if (rdata_.status && rdata_.data) {
      setIsdownloadavailable(true)
    }
  }, [])

  React.useEffect(() => {
    init()
  }, [init])

  return (
    <>
      <PageHeader
        title={
          <Typography variant='h1' sx={{ mb: 5 }}>
            Help Center
          </Typography>
        }
      />
      <Grid container spacing={6}>
        <Grid item xs={12} lg={12} sm={12} display='grid' gap={5}>
          <HelpHeroSearch />
          <HelpProductInfo isdownloadavailable={isdownloadavailable} />
          <HelpPopularArticles />
        </Grid>
      </Grid>
    </>
  )
}
