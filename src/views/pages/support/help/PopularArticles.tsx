// ** MUI Imports
import { CardContent, Grid, Card, CardHeader, Typography, Stack, IconButton } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import Icon from 'src/@core/components/icon'
import { apidomain } from 'src/configs'

const articles = [
  {
    id: '1',
    category: 'Scores',
    name: 'Understanding Credit Scores',
    description: 'Demystify credit scores and their impact on your financial health. Learn how to interpret your credit report',
    url: '#',
    filename: 'Vaults - Understanding Credit Scores.pdf'
  },
  {
    id: '2',
    category: 'Reporting Fraud',
    name: 'What You Need to Know',
    description: 'Know the signs of fraudulent activity and understand the steps to report it. Learn how we prioritize your security',
    url: '#',
    filename: 'Vaults - What You Need to Know.pdf'
  },
  {
    id: '3',
    category: 'Your Guide',
    name: 'Contacting Customer Support',
    description: 'Find the various channels through which you can reach our customer support team for assistance.',
    url: '#',
    filename: 'Vaults - Contacting Customer Support.pdf'
  },
  {
    id: '4',
    category: 'Savings Account',
    name: 'Choosing the Right Savings Account',
    description: 'Explore the features and benefits of different savings account options to help you make an informed decision that aligns',
    url: '#',
    filename: 'Vaults - Choosing the Right Savings Account.pdf'
  },
  {
    id: '5',
    category: 'Fees',
    name: 'Demystifying Overdraft Fees',
    description: 'Understand how overdraft fees work, how to avoid them, and what to do if you find yourself in an overdraft situation',
    url: '#',
    filename: 'Vaults - Demystifying Overdraft Fees.pdf'
  },
  {
    id: '6',
    category: 'Investment',
    name: 'Investment Basics for Beginners',
    description: "A beginner's guide to understanding different investment options, risk factors, and potential returns",
    url: '#',
    filename: 'Vaults - Investment Basics for Beginners.pdf'
  },
  {
    id: '7',
    category: 'Tips',
    name: 'Credit Card Usage Tips and Tricks',
    description: "Learn how to maximize the benefits of your credit card while maintaining responsible usage habits",
    url: '#',
    filename: 'Vaults - Credit Card Usage Tips & Tricks.pdf'
  },
  {
    id: '8',
    category: 'Traveling Card',
    name: 'Traveling with Your Debit/Credit Card',
    description: "Tips and precautions for using your cards while traveling to ensure a secure and hassle-free experience",
    url: '#',
    filename: 'Vaults - Traveling With Your Debit_Credit Card.pdf'
  },
  {
    id: '9',
    category: 'Imergency Funds',
    name: 'The Importance of Emergency Funds',
    description: "Understand why having an emergency fund is crucial for financial stability and how to build one.",
    url: '#',
    filename: 'Vaults - The Importance of Emergency Funds.pdf'
  }
]

const HelpPopularArticles = () => {

  const downloadHelpFile = async (filename: string) => {
    let a = window.document.createElement('a')
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.href = `${apidomain}/${filename}`
    let e: any = window.document.createEvent('MouseEvents')
    e.initMouseEvent('click', true, true)
    a.dispatchEvent(e)
  }

  const renderTabs = (theme: Theme) => {
    return articles.map((item: any, index: any) => {
      return (
        <Grid item xs={4} key={index}>
          <Stack
            gap={5}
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
            <Typography color={theme.palette.primary.light} fontWeight='bold'>{item.category}</Typography>
            <Stack gap={5} mb={5}>
              <Typography fontSize={25} fontWeight='bold'>{item.name}</Typography>
              <Typography fontSize={14}>{item.description}</Typography>
            </Stack>
            <Stack direction='row' gap={2} alignItems='center' sx={{ cursor: 'pointer' }}>
              <Typography fontSize={18} color={theme.palette.primary.main}>Download</Typography>
              <IconButton
                sx={{ backgroundColor: `${theme.palette.customColors.darkPaperBg}` }}
                onClick={() => downloadHelpFile(item.filename)}
              >
                <Icon
                  icon='tabler:download'
                  color={theme.palette.primary.main}
                  fontSize={20}
                />
              </IconButton>
            </Stack>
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
          title='Popular Help Articles'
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

export default HelpPopularArticles
