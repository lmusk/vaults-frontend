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
  styled,
  Paper,
  useMediaQuery
} from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import PageHeader from 'src/@core/components/page-header'
import CustomInput from 'src/components/CustomInput'

const NeedMoreHelp = () => {
  // ** Hook
  const theme = useTheme()
  const isMobile = useMediaQuery((theme: Theme) => theme.breakpoints.down('md'))

  const StyledHelpBox = ({ icon, title, content }: any) => {
    return (
      <Stack
        direction='row'
        gap={isMobile ? 5: 10}
        sx={{
          borderWidth: 1,
          alignItems: 'left',
          borderRadius: '10px',
          borderStyle: 'solid',
          borderColor: theme.palette.grey.A700,
          backgroundColor: theme.palette.customColors.bodyBg,
          padding: theme.spacing(isMobile? 3: 6),
          height: '100%'
          // justifyContent: 'space-between'
        }}
      >
        <IconButton >
          <Icon icon={icon} color={theme.palette.primary.main} fontSize={50} />
        </IconButton>
        <Stack gap={2} sx={{ cursor: 'pointer' }}>
          <Typography fontSize={22}>{title}</Typography>
          <Stack gap={1}>{content}</Stack>
        </Stack>
      </Stack>
    )
  }

  return (
    <>
      <Card sx={{ paddingX: isMobile ? 1: 5 }}>
        <CardHeader
          title='Need More Help?'
          sx={{
            margin: theme.spacing(2, 5),
            paddingLeft: 'unset',
            fontSize: '20px!important',
            borderBottom: 1,
            borderBottomStyle: 'dashed',
            borderColor: `${theme.palette.primary.main}`
          }}
        />
        <CardContent sx={{ marginTop: 10 }}>
          <Grid container spacing={5}>
            <Grid item xs={12}>
              <StyledHelpBox
                icon='tabler:phone-call'
                title='Call Now'
                content={
                  <>
                    <Typography>+971 4 333 8154</Typography>
                  </>
                }
              />
            </Grid>
            <Grid item xs={12}>
              <StyledHelpBox
                icon='tabler:mail-opened'
                title='Email Address'
                content={
                  <>
                    <Typography>info@digiasia.asia</Typography>
                  </>
                }
              />
            </Grid>
            <Grid item xs={12}>
              <StyledHelpBox
                icon='tabler:map-pin'
                title='Location'
                content={
                  <>
                    <Typography>Office 503, Crystal Towers, Business Bay, Duba</Typography>
                  </>
                }
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default NeedMoreHelp
