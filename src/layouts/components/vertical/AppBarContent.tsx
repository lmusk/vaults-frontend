// ** MUI Imports
import { Stack, Typography } from '@mui/material'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import WarningIcon from '@mui/icons-material/Warning'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Type Import
import { Settings } from 'src/@core/context/settingsContext'
// import LanguageDropdown from 'src/@core/layouts/components/shared-components/LanguageDropdown'

// ** Components
import ModeToggler from 'src/@core/layouts/components/shared-components/ModeToggler'
import UserDropdown from 'src/@core/layouts/components/shared-components/UserDropdown'
import { useRouter } from 'next/router'
import { useAuth } from 'src/hooks/useAuth'
import { isOrgnisationAdmin } from 'src/configs'

interface Props {
  hidden: boolean
  settings: Settings
  toggleNavVisibility: () => void
  saveSettings: (values: Settings) => void
}

const AppBarContent = (props: Props) => {
  // ** Props
  const { hidden, settings, saveSettings, toggleNavVisibility } = props
  const router = useRouter()
  const { user } = useAuth()

  return (
    <>
      <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box className='actions-left' sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
          {hidden ? (
            <IconButton color='inherit' sx={{ ml: -2.75 }} onClick={toggleNavVisibility}>
              <Icon fontSize='1.5rem' icon='tabler:menu-2' />
            </IconButton>
          ) : null}
        </Box>
        {!hidden && ((user && !user.is_kyc_completed) && (user && user.permissionId.title != "superadmin")) && (

          <Box sx={{ position: 'relative' }} gap={2} display='flex' flexDirection='column'>
            <Stack sx={{ flexDirection: { md: 'row', xs: 'column' } }} gap={1}>
              <Typography sx={{ display: 'flex' }} variant='h5' color='#0082FB'>
                <WarningIcon sx={{ color: '#0082FB' }} />
                Warning! Your Account Document is not verified.
              </Typography>
              <Typography variant='body1'>
                Please{' '}
                <a
                  href='#'
                  onClick={() => {
                    // setAllowedUser(true)
                    if(isOrgnisationAdmin(user?.permissionId._id)) router.replace('/organization/profile/kyc')
                    else router.replace('/kycmanager')
                  }}
                  style={{ color: '#2fff54' }}
                >
                  Click Here
                </a>{' '}
                to complete your identity verification.
              </Typography>
            </Stack>
          </Box> 
          )}

        <Box className='actions-right' sx={{ display: 'flex', alignItems: 'center' }}>
          <ModeToggler settings={settings} saveSettings={saveSettings} />
          <UserDropdown settings={settings} />
        </Box>
      </Box>
      {hidden && ((user && !user.is_kyc_completed) && (user && user.permissionId.title != "superadmin")) ? (
        <Box sx={{ width: '100%' }} gap={2} display='flex' flexDirection='column'>
          <Stack sx={{ flexDirection: { md: 'row', xs: 'column' } }} gap={1}>
            <Typography sx={{ display: 'flex' }} variant='h5' color='#0082FB'>
              <WarningIcon sx={{ color: '#0082FB' }} />
              Warning! Your Account Document is not verified.
            </Typography>
            <Typography variant='body1'>
              Please{' '}
              <a
                href='#'
                onClick={() => {
                  // setAllowedUser(true)
                  router.replace('/profile/idverification')
                }}
                style={{ color: '#2fff54' }}
              >
                Click Here
              </a>{' '}
              to complete your identity verification.
            </Typography>
          </Stack>
        </Box>
      ) : null}
    </>
  )
}

export default AppBarContent
