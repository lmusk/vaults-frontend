// ** React Imports
import { useState, useEffect, ReactNode, useCallback } from 'react'
import { useRouter } from 'next/router';

// ** Next Import
import Link from 'next/link'

// ** MUI Components
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Box, { BoxProps } from '@mui/material/Box'
import useMediaQuery from '@mui/material/useMediaQuery'
import { styled, useTheme } from '@mui/material/styles'
import MuiFormControlLabel, { FormControlLabelProps } from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'


// ** Custom Component Import
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Third Party Imports
import * as yup from 'yup'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useAuth, useLoading } from 'src/hooks/useAuth'


// ** Layout Import
import BlankLayout from 'src/@core/layouts/BlankLayout'

// ** Demo Imports
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2'
import toast from 'react-hot-toast';

// Styled Components
const ForgotPasswordIllustration = styled('img')(({ theme }) => ({
  zIndex: 2,
  maxHeight: 650,
  marginTop: theme.spacing(12),
  marginBottom: theme.spacing(12),
  [theme.breakpoints.down(1540)]: {
    maxHeight: 550
  },
  [theme.breakpoints.down('lg')]: {
    maxHeight: 500
  }
}))

const RightWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  width: '100%',
  [theme.breakpoints.up('md')]: {
    maxWidth: 450
  },
  [theme.breakpoints.up('lg')]: {
    maxWidth: 600
  },
  [theme.breakpoints.up('xl')]: {
    maxWidth: 750
  }
}))

const FormControlLabel = styled(MuiFormControlLabel)<FormControlLabelProps>(({ theme }) => ({
  '& .MuiFormControlLabel-label': {
    color: theme.palette.text.secondary
  }
}))

const schema = yup.object().shape({
  password: yup.string().min(5).required(),
  password1: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your new password'),
})

const defaultValues = {
  password: '',
  password1: ''
}

interface FormData {
  password: string
  password1: string
}

const ResetUserPassword = () => {
  // ** Hooks
  const theme = useTheme()
  const auth = useAuth()
  const router = useRouter();
  const { token, userId } = router.query; // Accessing query parameters  

  const { setLoading } = useLoading()
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [showPassword1, setShowPassword1] = useState<boolean>(false)
  const [isLoaded, setIsLoaded] = useState<boolean>(true)
  // ** Vars
  const hidden = useMediaQuery(theme.breakpoints.down('md'))

  const {
    control,
    setError,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })

  const fetchData = useCallback(async () => {
    setLoading(true)
    if (router.isReady) {
      if (!token || !userId || !isLoaded) {
        setLoading(false)
        router.push('/')
        return
      } else {
        const isPossible: any = await auth.checkToken({ token, userId } as any)
        setLoading(false)
        if (!isPossible.status) {
          router.push('/login')
          return
        }
      }
    }
  }, [router.isReady, token])

  useEffect(() => {
    fetchData();
  }, [fetchData])

  const onSubmit = async (data: FormData) => {
    const { password } = data
    setLoading(true)
    await fetchData();
    let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const rdata: any = await auth.resetPassword({ token, userId, newPassword: password, timezone } as any)
    if (rdata.status) {
      toast.success('Your password has been reset successfully')
      await auth.login({ email: rdata.data.email, password, rememberMe: true })
      setLoading(false)
    }
    setLoading(false)
  }

  const registerContent = <RightWrapper>
    <Box
      sx={{
        p: [6, 12],
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Box sx={{ width: '100%', maxWidth: 400 }}>
        {/* <svg width={34} viewBox='0 0 32 22' fill='none' xmlns='http://www.w3.org/2000/svg'>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        fill={theme.palette.primary.main}
        d='M0.00172773 0V6.85398C0.00172773 6.85398 -0.133178 9.01207 1.98092 10.8388L13.6912 21.9964L19.7809 21.9181L18.8042 9.88248L16.4951 7.17289L9.23799 0H0.00172773Z'
      />
      <path
        fill='#161616'
        opacity={0.06}
        fillRule='evenodd'
        clipRule='evenodd'
        d='M7.69824 16.4364L12.5199 3.23696L16.5541 7.25596L7.69824 16.4364Z'
      />
      <path
        fill='#161616'
        opacity={0.06}
        fillRule='evenodd'
        clipRule='evenodd'
        d='M8.07751 15.9175L13.9419 4.63989L16.5849 7.28475L8.07751 15.9175Z'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        fill={theme.palette.primary.main}
        d='M7.77295 16.3566L23.6563 0H32V6.88383C32 6.88383 31.8262 9.17836 30.6591 10.4057L19.7824 22H13.6938L7.77295 16.3566Z'
      />
    </svg> */}
        <Box sx={{ my: 6 }}>
          <Typography sx={{ mb: 1.5, fontWeight: 500, fontSize: '1.625rem', lineHeight: 1.385 }}>
            Reset your password 🔒
          </Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            Choose your new password.
          </Typography>
        </Box>
        <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name='password'
            control={control}
            rules={{ required: true }}
            render={({ field: { value, onChange, onBlur } }) => (
              <CustomTextField
                fullWidth
                sx={{ mb: 4 }}
                value={value}
                onBlur={onBlur}
                label='New Password'
                onChange={onChange}
                id='auth-reset-password'
                error={Boolean(errors.password)}
                {...(errors.password && { helperText: errors.password.message })}
                type={showPassword ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        edge='end'
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <Icon fontSize='1.25rem' icon={showPassword ? 'tabler:eye' : 'tabler:eye-off'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            )}
          />
          <Controller
            name='password1'
            control={control}
            rules={{ required: true }}
            render={({ field: { value, onChange, onBlur } }) => (
              <CustomTextField
                sx={{ mb: 4 }}
                fullWidth
                value={value}
                onBlur={onBlur}
                label='Confirm Password'
                onChange={onChange}
                id='auth-reset-confirmpassword'
                error={Boolean(errors.password1)}
                {...(errors.password1 && { helperText: errors.password1.message })}
                type={showPassword1 ? 'text' : 'password'}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position='end'>
                      <IconButton
                        edge='end'
                        onMouseDown={e => e.preventDefault()}
                        onClick={() => setShowPassword1(!showPassword1)}
                      >
                        <Icon fontSize='1.25rem' icon={showPassword1 ? 'tabler:eye' : 'tabler:eye-off'} />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            )}
          />
          <Button fullWidth type='submit' variant='contained' sx={{ mb: 4 }}>
            Submit
          </Button>
        </form>
      </Box>
    </Box>
  </RightWrapper>

  // setLoading(true)


  return (
    < Box className='content-right' sx={{ backgroundColor: 'background.paper' }}>
      {isLoaded && !hidden ? (
        <>
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              position: 'relative',
              alignItems: 'center',
              borderRadius: '20px',
              justifyContent: 'center',
              backgroundColor: 'customColors.bodyBg',
              margin: theme => theme.spacing(8, 0, 8, 8)
            }}
          >
            <ForgotPasswordIllustration
              alt='forgot-password-illustration'
              src={`/images/pages/reset-user-password-${theme.palette.mode}.svg`}
            />
            <FooterIllustrationsV2 />
          </Box>
          {registerContent}
        </>
      ) : isLoaded && hidden ? (
        <>
          {registerContent}
        </>
      ) : null}
    </Box >
  )
}

ResetUserPassword.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

ResetUserPassword.guestGuard = true

export default ResetUserPassword
