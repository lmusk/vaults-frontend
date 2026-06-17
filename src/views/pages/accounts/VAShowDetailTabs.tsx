// ** React Imports
import { useCallback, useContext, useEffect, useState } from 'react'

// ** MUI Imports
import { Dialog, Grid, Stack, Typography, DialogTitle, DialogContent, useMediaQuery } from '@mui/material'
import { useTheme } from '@mui/material/styles'

const ShowAccountDetail = ({ item, handleDialogToggle, open }: any) => {
  const theme = useTheme()
  const direction = useMediaQuery(theme.breakpoints.down('md')) ? 'column' : 'row'
  const labelWidth = useMediaQuery(theme.breakpoints.down('md')) ? 12 : 3

  return (
    <>
      <Dialog fullWidth maxWidth='md' onClose={handleDialogToggle} open={open}>
        <DialogTitle
          component='div'
          sx={{
            textAlign: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Typography variant='h3' sx={{ mb: 2 }}>
            Account Detail
          </Typography>
        </DialogTitle>
        <DialogContent
          sx={{
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Grid container rowSpacing={8} columns={{ xs: 12, sm: 12, md: 12 }} sx={{ pt: 5 }}>
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Account Name</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.provider_name}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Account Number</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.prefix}
                </Typography>
              </Stack>
            </Grid>
            {/* <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Bank</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.bank}
                </Typography>
              </Stack>
            </Grid> */}
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Swift</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.swift}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Bank Address</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.bankAddress}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Currency</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.currency}
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Stack direction={direction} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Grid item xs={labelWidth}>
                  <Typography sx={{ mb: 1 }}>Type</Typography>
                </Grid>
                <Typography fontWeight='bold' sx={{ mb: 1 }}>
                  {item?.priority ? 'Primary' : 'Common'}
                </Typography>
              </Stack>
            </Grid>

          </Grid>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default ShowAccountDetail
