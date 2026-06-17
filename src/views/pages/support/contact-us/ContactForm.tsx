// ** MUI Imports
import {
  CardContent,
  Grid,
  Card,
  CardHeader,
  Typography,
  Stack,
  IconButton,
  Button,
  useMediaQuery,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Link,
  Popover,
  MenuItem,
  styled
} from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'
import React, { useState } from 'react'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import CustomTextField from 'src/@core/components/mui/text-field'
import CustomPhoneTextField from 'src/@core/components/mui/phonetext-field'
import { Country, State, City } from 'country-state-city'

const ContactUsForm = () => {

  const [phone, setPhone] = useState('')
  // ** Hook  const [confirmationopen, setConfirmationopen] = useState<boolean>(false)
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }
  const handleOnChange = (value:any) => {
    setPhone(value)
    // this.setState({
    //    phone: value
    // });
 }
 
  const open = Boolean(anchorEl)
  const id = open ? 'simple-popover' : undefined

  const theme = useTheme()
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'))

  return (
    <>
      <Card>
        <CardHeader
          title='Get in touch with us'
          sx={{
            margin: theme.spacing(2, 5),
            paddingLeft: 'unset',
            borderBottom: 1,
            borderBottomStyle: 'dashed',
            borderColor: `${theme.palette.primary.main}`
          }}
        />
        <CardContent>
          <Grid container spacing={isMobile ? 5 : 10}>
            <Grid item md={6} xs={12}>
              <Stack>
                <Typography>Name</Typography>
                {/* <CustomInput placeholder='Enter Your Name' /> */}
                <CustomTextField
                    fullWidth
                    
                    // value={value}
                    placeholder='Enter Your Name' 
                    // label='Enter Your Name'
                    // onChange={onChange}
                    // error={Boolean(errors.address2)}
                    // {...(errors.address2 && { helperText: errors.address2.message })}
                  />
              </Stack>
            </Grid>
            <Grid item md={6} xs={12}>
              <Stack>
                <Typography>Email</Typography>
                <CustomTextField fullWidth
                     placeholder='Enter Your Email' />
              </Stack>
            </Grid>
            <Grid item md={6} xs={12}>
              <Stack>
                <Typography>Phone</Typography>
                <CustomPhoneTextField defaultCountry={'us'} onChange={handleOnChange} value={phone}/>
              </Stack>
            </Grid>
            <Grid item md={6} xs={12}>
              <Stack>
                <Typography>Country</Typography>
                {/* <CustomInput /> */}
                <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    // value={value}
                    label=''
                    onChange={(...eventsPrams) => {
                      // setCountryCode(eventsPrams[0].target.value)
                      // onChange(...eventsPrams)
                    }}
                    // error={Boolean(errors.country_code)}
                    // {...(errors.country_code && { helperText: errors.country_code.message })}
                  >
                    {Country.getAllCountries().map((country_: any) => (
                      <MenuItem key={country_.name} value={country_.isoCode}>
                        {country_.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
              </Stack>
            </Grid>
            <Grid item md={12} xs={12}>
              <Stack>
                <Typography>Message</Typography>
                <CustomTextField fullWidth placeholder='Enter Your Message' type="textarea" />
              </Stack>
            </Grid>
            <Grid item md={12} xs={12}>
              <Button variant='contained' onMouseOver={handleClick}  >
                Send Message
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right'
        }}
      >
        <DialogTitle id='alert-dialog-title' style={{ fontWeight: 'bold' }}>
          Dear Customer,
        </DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>
            <Typography style={{ padding: '1rem 0' }}>
              Thank you for contacting us! We’ve received your message and a member of our team will get back to you as
              soon as possible.
            </Typography>
            <Typography style={{ padding: '1rem 0' }}>Our standard response time is typically 24-48 hours</Typography>
            <Typography style={{ padding: '1rem 0' }}>
              In the meantime, you may contact us via email info@digiasia.asia & reach us at +971 4 333 8154 for more
              information.
            </Typography>
            <Typography style={{ padding: '1rem 0' }}>
              We appreciate your patience and look forward to assisting you!
            </Typography>
            <Typography fontWeight={'bold'}>Best regards,</Typography>
            <Typography fontWeight={'bold'}>Digiasia Team</Typography>
            <Link target='_blank' href='https://vaults.vc/'>
              https://vaults.vc/
            </Link>
          </DialogContentText>
        </DialogContent>{' '}
      </Popover>
    </>
  )
}

export default ContactUsForm
