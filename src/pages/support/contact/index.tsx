import * as React from 'react'
import { Stack, Grid, Typography } from '@mui/material'
import PageHeader from 'src/@core/components/page-header'
import ContactUsForm from 'src/views/pages/support/contact-us/ContactForm'
import NeedMoreHelp from 'src/views/pages/support/contact-us/MoreHelp'

export default function AccordionUsage() {
  return (
    <>
      <PageHeader
        title={
          <Typography variant='h1' sx={{ mb: 5 }}>
            Contact Us
          </Typography>
        }
      />
      <Grid container spacing={6}>
        <Grid item xs={12} lg={8} sm={12} display='grid' gap={5}>
          <ContactUsForm />
        </Grid>
        <Grid item xs={12} lg={4} sm={12} display='grid' gap={5}>
          <NeedMoreHelp />
        </Grid>
      </Grid>
    </>
  )
}
