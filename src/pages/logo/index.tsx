import { Box, Button, ButtonProps, CardContent, CardHeader, Grid, styled, Typography } from '@mui/material'
import { ChangeEvent, ElementType, useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { get_cmsconfig_type, upload_logo } from 'src/_api'
import { adminLOGO, apidomain } from 'src/configs'
import { useLoading } from 'src/hooks/useAuth'

const ImgStyled = styled('img')(({ theme }) => ({
  width: 200,
  height: 80,
  marginRight: theme.spacing(6),
  borderRadius: theme.shape.borderRadius
}))

const ButtonStyled = styled(Button)<ButtonProps & { component?: ElementType; htmlFor?: string }>(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    textAlign: 'center'
  }
}))

const ResetButtonStyled = styled(Button)<ButtonProps>(({ theme }) => ({
  marginLeft: theme.spacing(4),
  [theme.breakpoints.down('sm')]: {
    width: '100%',
    marginLeft: 0,
    textAlign: 'center',
    marginTop: theme.spacing(2)
  }
}))

const Logo = () => {
  const { setLoading } = useLoading()
  const [imgSrc, setImgSrc] = useState<string | any>('')
  const [oldimgSrc, setOldImgSrc] = useState<string | any>('')
  const [photoLoaded, setPhotoLoaded] = useState<boolean>(false)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [inputValue, setInputValue] = useState<string>('')

  const handleInputImageChange = (file: ChangeEvent) => {
    const reader = new FileReader()
    const { files } = file.target as HTMLInputElement

    if (files && files.length !== 0) {
      setPhotoFile(files[0])
      reader.onload = () => setImgSrc(reader.result as string)
      reader.readAsDataURL(files[0])
      setPhotoLoaded(true)
      if (reader.result !== null) {
        setInputValue(reader.result as string)
      }
    }
  }

  const handleInputImageReset = () => {
    setInputValue('')
    setImgSrc(oldimgSrc)
    setPhotoLoaded(false)
  }

  const savePhoto = async () => {
    // if (!user) return; // Check if user is not null//+
    if (photoFile) {
      const param = new FormData()
      param.append('logo', photoFile || new File([], 'default.png'))
      setLoading(true)
      const { data } = await upload_logo(param)
      setLoading(false)
      if (data.status) {
        toast.success('successfully uploaded logo')
      } else {
        toast.error('Error uploading logo')
      }
    }
  }

  const init = useCallback(async () => {
    const rdata = await get_cmsconfig_type(adminLOGO)
    if (rdata.status) {
      setImgSrc(`${apidomain}/${rdata.data.value}`)
      setOldImgSrc(`${apidomain}/${rdata.data.value}`)
    }
  }, [])

  useEffect(() => {
    init()
  }, [init])

  return (
    <Grid container spacing={6}>
      {/* Account Details Card */}
      <Grid item xs={12}>
        <CardHeader title='LOGO UPLOAD' />
        <CardContent sx={{ pt: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <ImgStyled src={imgSrc} alt='Profile Pic' />
            <div>
              {photoLoaded && (
                <ButtonStyled
                  component='label'
                  variant='contained'
                  htmlFor='account-settings-upload-image'
                  onClick={savePhoto}
                >
                  Save
                </ButtonStyled>
              )}
              {!photoLoaded && (
                <ButtonStyled component='label' variant='contained' htmlFor='account-settings-upload-image'>
                  Upload New Photo
                  <input
                    hidden
                    type='file'
                    value={inputValue}
                    accept='image/png, image/jpeg'
                    onChange={handleInputImageChange}
                    id='account-settings-upload-image'
                  />
                </ButtonStyled>
              )}
              <ResetButtonStyled color='secondary' variant='tonal' onClick={handleInputImageReset}>
                Reset
              </ResetButtonStyled>
              <Typography sx={{ mt: 4, color: 'text.disabled' }}>Allowed PNG or JPEG. Max size of 800K.</Typography>
            </div>
          </Box>
        </CardContent>
      </Grid>
    </Grid>
  )
}

export default Logo
