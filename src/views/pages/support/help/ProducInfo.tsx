// ** MUI Imports
import { CardContent, Grid, Card, CardHeader, Typography, Stack, IconButton } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'

const infoArray = [
  {
    id: '1',
    name: 'Wallet',
    description: 'The best self-hosted wallet',
    url: '#',
    icon: 'tabler:wallet'
  },
  {
    id: '2',
    name: 'E-Commerce',
    description: 'Accept payment from anyone',
    url: '#',
    icon: 'tabler:shopping-cart'
  },
  {
    id: '3',
    name: 'Cloud',
    description: 'Build the future of payments',
    url: '#',
    icon: 'tabler:cloud'
  },
  {
    id: '4',
    name: 'Exchange',
    description: 'Access our exchange',
    url: '#',
    icon: 'tabler:transfer'
  },
  {
    id: '5',
    name: 'Card',
    description: 'Spend funds, earn rewards',
    url: '#',
    icon: 'tabler:credit-card'
  },
  {
    id: '6',
    name: 'Loans & Credit',
    description: 'Applying for Loans or Credit Card',
    url: '#',
    icon: 'tabler:coins'
  }
]

const HelpProductInfo = ({ isdownloadavailable }: { isdownloadavailable: boolean }) => {
  const renderTabs = (theme: Theme) => {
    return infoArray.map((item: any, index: any) => {
      return (
        <Grid item xs={4} key={index}>
          <Stack
            direction='row'
            sx={{
              borderWidth: 1,
              alignItems: 'left',
              borderRadius: '10px',
              borderStyle: 'solid',
              borderColor: theme.palette.grey.A700,
              backgroundColor: theme.palette.customColors.bodyBg,
              padding: theme.spacing(4, 5),
              height: '100%',
              justifyContent: 'space-between'
            }}
          >
            <IconButton
              sx={{ backgroundColor: `${theme.palette.customColors.darkPaperBg}`, padding: theme.spacing(2, 4) }}
            >
              <Icon icon={item.icon} fontSize={32} color={theme.palette.primary.main} />
            </IconButton>
            <Stack gap={3}>
              <Typography fontSize={20}>{item.name}</Typography>
              <Typography fontSize={14}>{item.description}</Typography>
            </Stack>
            {isdownloadavailable ? (
              <IconButton
                sx={{ backgroundColor: `${theme.palette.customColors.darkPaperBg}`, padding: theme.spacing(2, 4) }}
                disabled={!isdownloadavailable}
              >
                <Icon
                  icon='tabler:download'
                  fontSize={32}
                  onClick={() => navigator.clipboard.writeText(item.wallet_id)}
                />
              </IconButton>
            ) : (
              ''
            )}
          </Stack>
        </Grid>
      )
    })
  }
  // ** Hook
  const theme = useTheme()

  return (
    <>
      <Card>
        <CardHeader
          title='Product Info'
          sx={{
            margin: theme.spacing(5),
            borderBottom: 1,
            borderBottomStyle: 'dashed',
            borderColor: `${theme.palette.primary.main}`
          }}
        />
        <CardContent>
          <Grid container spacing={5}>
            {renderTabs(theme)}
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default HelpProductInfo
