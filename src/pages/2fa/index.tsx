// ** React Imports
import { ReactNode, ChangeEvent, useState, KeyboardEvent, useEffect, useCallback } from 'react'
// ** MUI Components
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import { styled, useTheme } from '@mui/material/styles'
import MuiCard, { CardProps } from '@mui/material/Card'

// ** Third Party Imports
import Cleave from 'cleave.js/react'
import { useForm, Controller } from 'react-hook-form'

// ** Configs
import themeConfig from 'src/configs/themeConfig'

// ** Layout Import
import BlankLayout from 'src/@core/layouts/BlankLayout'

// ** Demo Imports
import AuthIllustrationV1Wrapper from 'src/views/pages/auth/AuthIllustrationV1Wrapper'

// ** Custom Styled Component
import CleaveWrapper from 'src/@core/styles/libs/react-cleave'

// ** Util Import
import { hexToRGBA } from 'src/@core/utils/hex-to-rgba'

import { OTPVerify, get2FACode } from 'src/_api'
// ** Styles
import 'cleave.js/dist/addons/cleave-phone.us'
import toast from 'react-hot-toast'
import authConfig from 'src/configs/auth'
import { useRouter } from 'next/router'
import { Stack } from '@mui/material'
import { useAuth } from 'src/hooks/useAuth'

// ** Styled Components
const Card = styled(MuiCard)<CardProps>(({ theme }) => ({
  [theme.breakpoints.up('sm')]: { width: '25rem' }
}))

const CleaveInput = styled(Cleave)(({ theme }) => ({
  maxWidth: 48,
  textAlign: 'center',
  height: '48px !important',
  fontSize: '150% !important',
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  '&:not(:last-child)': {
    marginRight: theme.spacing(2)
  },
  '&::-webkit-outer-spin-button, &::-webkit-inner-spin-button': {
    margin: 0,
    WebkitAppearance: 'none'
  }
}))

const defaultValues: { [key: string]: string } = {
  val1: '',
  val2: '',
  val3: '',
  val4: '',
  val5: '',
  val6: ''
}

const TwoStepsV1 = () => {
  // ** State
  const [otp, setOtp] = useState('')
  const [isBackspace, setIsBackspace] = useState<boolean>(false)
  const [qrImg, setQRImg] = useState('')

  // ** Hooks
  const theme = useTheme()
  const { user, setUser } = useAuth()
  const router = useRouter()

  const {
    control,
    formState: { errors },
    setValue
  } = useForm({ defaultValues })

  // ** Vars
  const errorsArray = Object.keys(errors)

  const handleChange = (event: any, onChange: (...event: any[]) => void) => {
    if (!isBackspace) {
      onChange(event)

      // @ts-ignore
      const form = event.target.form
      const index = [...form].indexOf(event.target)
      setOtp(form[0].value + form[1].value + form[2].value + form[3].value + form[4].value + form[5].value)
      if (form[index].value && form[index].value.length) {
        form.elements[index + 1].focus()
      }
      event.preventDefault()
    } else {
      // @ts-ignore
      const form = event.target.form
      setOtp(form[0].value + form[1].value + form[2].value + form[3].value + form[4].value + form[5].value)
    }
  }

  const handleKeyDown = async (event: KeyboardEvent) => {
    if (event.key === 'Backspace') {
      // @ts-ignore
      const form = event.target.form
      setOtp(form[0].value + form[1].value + form[2].value + form[3].value + form[4].value + form[5].value)
      const index = [...form].indexOf(event.target)
      if (index >= 1) {
        if (!(form[index].value && form[index].value.length)) {
          form.elements[index - 1].focus()
        }
      }
      setIsBackspace(true)
    } else {
      setIsBackspace(false)
    }

    const key = event.key
    const ctrl = event.ctrlKey ? event.ctrlKey : ((key === "Control") ? true : false); // ctrl detection

    if (key == "v" && ctrl) {
      const text: any = await navigator.clipboard.readText();
      if (!isNaN(text)) {
        setOtp(text + "")
        setValue("val1", text.slice(0, 1))
        setValue("val2", text.slice(1, 2))
        setValue("val3", text.slice(2, 3))
        setValue("val4", text.slice(3, 4))
        setValue("val5", text.slice(4, 5))
        setValue("val6", text.slice(5, 6))
      }
    }
  }

  const renderInputs = () => {
    return Object.keys(defaultValues).map((val, index) => (
      <Controller
        key={val}
        name={val}
        control={control}
        rules={{ required: true }}
        render={({ field: { value, onChange } }) => (
          <Box
            type='tel'
            maxLength={1}
            value={value}
            autoFocus={index === 0}
            component={CleaveInput}
            onKeyDown={handleKeyDown}
            onChange={(event: ChangeEvent) => handleChange(event, onChange)}
            options={{ blocks: [1], numeral: true, numeralPositiveOnly: true }}
            sx={{ [theme.breakpoints.down('sm')]: { px: `${theme.spacing(2)} !important` } }}
          />
        )}
      />
    ))
  }

  const VerifyOPTCode = async () => {
    if (otp.length === 6) {
      if (user) {
        const result = await OTPVerify(user._id, otp);
        if (result.status) {
          window.localStorage.setItem(authConfig.storageTokenKeyName, result.data.token)
          window.localStorage.setItem('user', JSON.stringify(result.data.data))
          const redirectURL = '/home/'
          setUser({ ...result.data.data, efa: true, isAllow: true });
          router.replace(redirectURL as string)
          toast.success('OTP Verified Successfully');
        }
      }
    } else {
      toast.error('Invalid OTP')
    }
  }

  const get2FA = useCallback(async () => {
    if (user) {
      if (user?.twostep) {
        const result = await get2FACode(user._id, user.email)
        if (result.status) {
          setQRImg(result.data.dataURL)
        }
      } else {
        router.replace('/login')
      }
    }
  }, [user])

  useEffect(() => {
    get2FA()
  }, [get2FA])

  return (
    <Box className='content-center'>
      <AuthIllustrationV1Wrapper>
        <Card>
          <CardContent sx={{ p: theme => `${theme.spacing(10.5, 8, 8)} !important` }}>
            <Box sx={{ mb: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src='/images/main-logo.png' width={34} height={34} alt='logo' />
              <Typography variant='h3' sx={{ ml: 2.5, fontWeight: 700 }}>
                {themeConfig.templateName}
              </Typography>
            </Box>
            <Box sx={{ mb: 6 }}>
              <Typography variant='h4' sx={{ mb: 1.5 }}>
                Two-Step Verification 💬
              </Typography>
              <Typography sx={{ mb: 1.5, color: 'text.secondary' }}>
                Please Enter Google Authentication Code below to verify
              </Typography>
              <Stack justifyContent={"center"} alignItems={"center"} >
                <img src={qrImg} />
              </Stack>
            </Box>
            <Typography sx={{ fontWeight: 500, color: 'text.secondary' }}>Type your 6 digit OTP code</Typography>
            <form>
              <CleaveWrapper
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  ...(errorsArray.length && {
                    '& .invalid:focus': {
                      borderColor: theme => `${theme.palette.error.main} !important`,
                      boxShadow: theme => `0 1px 3px 0 ${hexToRGBA(theme.palette.error.main, 0.4)}`
                    }
                  })
                }}
              >
                {renderInputs()}
              </CleaveWrapper>
              {/* {errorsArray.length ? (
                <FormHelperText sx={{ color: 'error.main', fontSize: theme => theme.typography.body2.fontSize }}>
                  Please enter a valid OTP
                </FormHelperText>
              ) : null} */}
              <Button fullWidth type='button' onClick={VerifyOPTCode} variant='contained' sx={{ mt: 2 }}>
                Verify Code
              </Button>
            </form>
          </CardContent>
        </Card>
      </AuthIllustrationV1Wrapper>
    </Box>
  )
}

TwoStepsV1.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

export default TwoStepsV1
