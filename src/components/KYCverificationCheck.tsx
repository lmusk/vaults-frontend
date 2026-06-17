import WarningIcon from '@mui/icons-material/Warning'

// ** Hook Import
import { Box, Button, Card, Stack, Typography } from '@mui/material'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useAuth } from 'src/hooks/useAuth'

const KYCVerificaionCheck = () => {
  const { user } = useAuth()
  const router = useRouter()
  const [allowedUser, setAllowedUser] = useState(true)

  useEffect(() => {
    if ((user && user.is_kyc_completed) || (user && user.permissionId.title == "superadmin")) {
      setAllowedUser(true)
    } else {
      setAllowedUser(false)
    }
  }, [user])
  return (
    <>
    {
        !allowedUser &&
      <Stack
        position='fixed'
        sx={{
          zIndex: '10000',
          width: '100%',
          padding: '80px 20px',
          height: '100%',
          bottom: '0',
          right: '0',
          bgcolor: '#020202bd',
        //   top:"100px"
        }}
      >
        <Box sx={{ position: 'relative' }} component={Card} p={10} gap={2} display='flex' flexDirection='column'>
          <Button sx={{ position: 'absolute', top: '0.5rem', right: '1.5rem' }} onClick={() => setAllowedUser(true)}>
            X
          </Button>
          <Stack sx={{ flexDirection: { md: 'row', xs: 'column' } }} gap={1}>
            <Typography sx={{ display: 'flex' }} variant='h5' color='red'>
              <WarningIcon sx={{ color: 'yellow' }} />
              Warning! Your Account Document is not verified.
            </Typography>
            <Typography variant='h5'>You must complete your Identify Verification.</Typography>
          </Stack>
          <Stack sx={{ flexDirection: { md: 'row', xs: 'column' } }} gap={1}>
            {/* <Typography variant='body1' fontWeight={600}>
              Account Suspended.
            </Typography>
            <Typography variant='body1'>Your account is suspended due to outstanding payment.</Typography> */}
            <Typography variant='body1'>
              Please{' '}
              <a
                href='#'
                onClick={() => { 
                    setAllowedUser(true);
                    router.replace("/profile/idverification"); 
                }}
                style={{ color: '#2fff54' }}
              >
                Click Here
              </a>{' '}
              to complete your identity verification.
            </Typography>
          </Stack>
        </Box>
      </Stack>
    }
    </>
  )
}

export default KYCVerificaionCheck
