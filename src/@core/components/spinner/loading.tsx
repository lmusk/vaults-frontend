// ** MUI Imports
import { useTheme } from '@mui/material/styles'
import Box, { BoxProps } from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import { useContext } from 'react'
import { LoadingContext } from 'src/context/LoadingContext'

const LoadingSpinner = ({ sx }: { sx?: BoxProps['sx'] }) => {
  // ** Hook
  const theme = useTheme()
  const { loading } = useContext(LoadingContext)
  return (
    <>
      {
        loading &&
        <Box
          sx={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.5)',
            position: "fixed",
            top: 0,
            width: '100vw',
            zIndex: 1000000,
            ...sx
          }}
        >
          <img src='/images/main-logo.png' width={82} height={82} alt='logo' />
          <CircularProgress disableShrink sx={{ mt: 6 }} />
        </Box>
      }
    </>
  )
}

export default LoadingSpinner
