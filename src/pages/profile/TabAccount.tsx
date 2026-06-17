// ** React Imports
import { useState, ElementType, ChangeEvent, useContext, useEffect } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import Dialog from '@mui/material/Dialog'
import Divider from '@mui/material/Divider'
import { styled } from '@mui/material/styles'
import Checkbox from '@mui/material/Checkbox'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import CardHeader from '@mui/material/CardHeader'
import FormControl from '@mui/material/FormControl'
import CardContent from '@mui/material/CardContent'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import FormHelperText from '@mui/material/FormHelperText'
import Button, { ButtonProps } from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import { AuthContext } from 'src/context/AuthContext'

// ** Custom Component Import
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Third Party Imports
import { useForm, Controller } from 'react-hook-form'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import DatePicker from 'react-datepicker'
import { DateType } from 'src/types/forms/reactDatepickerTypes'
import { Country, State, City } from 'country-state-city'

// ** Api Imports
import { delete_profile, update_profile, upload_avatar } from '../../_api/usermanage/index'
import { apidomain } from 'src/configs'
import { useLoading } from 'src/hooks/useAuth'
import toast from 'react-hot-toast'

interface Data {
  username: string
  email: string
  firstname: string
  lastname: string
  middlename: string
  dateofbirth: string
  gender: string
  address1: string
  address2: string
  door_building_num: string
  postal_code: string
  country_code: string
  country_state_name: string
  city_name: string
  // nationality_code: string
  mobilenumber: string

  // state: string  
  // address: string
  // country: string
  // lastName: string
  // currency: string
  // language: string
  // timezone: string
  // firstName: string
  // organization: string
  // number: number | string
  // zipCode: number | string
}

const initialData: Data = {
  username: '',
  email: '',
  firstname: '',
  lastname: '',
  middlename: '',
  dateofbirth: '',
  gender: '',
  address1: '',
  address2: '',
  door_building_num: '',
  postal_code: '',
  country_code: '',
  country_state_name: '',
  city_name: '',
  // nationality_code: '',
  mobilenumber: ''
  // state: '',
  // number: '',
  // address: '',
  // zipCode: '',
  // lastName: 'Doe',
  // currency: 'usd',
  // firstName: 'John',
  // language: 'arabic',
  // timezone: 'gmt-12',
  // country: 'australia',
  // organization: 'Pixinvent',
  // email: 'john.doe@example.com'
}

const ImgStyled = styled('img')(({ theme }) => ({
  width: 100,
  height: 100,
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

const TabAccount = () => {

  /// hook
  const { setLoading } = useLoading()
  const { user, setUser, logout } = useContext(AuthContext)
  // ** State
  const [open, setOpen] = useState<boolean>(false)
  const [inputValue, setInputValue] = useState<string>('')
  const [userInput, setUserInput] = useState<string>('yes')
  const [formData, setFormData] = useState<Data>(initialData)
  const [imgSrc, setImgSrc] = useState<string | any>('')
  const [secondDialogOpen, setSecondDialogOpen] = useState<boolean>(false)
  const [photoLoaded, setPhotoLoaded] = useState<boolean>(false)
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: { checkbox: false } })

  const handleClose = () => setOpen(false)

  const handleSecondDialogClose = () => setSecondDialogOpen(false)

  const onSubmit = () => setOpen(true)

  const handleConfirmation = async (value: string) => {
    handleClose()
    setUserInput(value)
    setSecondDialogOpen(true)
    if (value === "yes") {
      const rdata = await delete_profile({ _id: user?._id })
      if (rdata.status) {
        toast.error("successfully deleted profile")
        setTimeout(() => {
          logout()
        }, 1000);
      } else {
        toast.error("Error")
      }
    }
  }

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


  const savePhoto = async () => {
    if (!user) return; // Check if user is not null//+
    if (photoFile) {
      const param = new FormData();
      param.append('image', photoFile || new File([], 'default.png'));
      param.append('_id', user._id);
      setLoading(true)
      const { data } = await upload_avatar(param)
      setLoading(false)
      if (data.status) {
        toast.success("successfully uploaded photo")
        setUser(data.data)
      } else {
        toast.error('Error uploading photo')
      }
    }
  }

  const handleInputImageReset = () => {
    setInputValue('')
    setImgSrc(user?.image)
    setPhotoLoaded(false)
  }

  const handleFormChange = (field: keyof Data, value: Data[keyof Data]) => {
    setFormData({ ...formData, [field]: value })
  }

  const updateProfile = async (formData: any) => {
    setLoading(true)
    const rdata = await update_profile({ updatedProfile: formData })
    setLoading(false)
    if (rdata.status) {
      setUser(formData)
      toast.success("successfully updated profile")
    } else {
      toast.error("Error updating profile")
    }
  }
  useEffect(() => {
    setFormData(user ? user : initialData)
    setImgSrc(`${apidomain}/${user?.image}`)

  }, [user])
  return (
    <Grid container spacing={6}>
      {/* Account Details Card */}
      <Grid item xs={12}>
        <Card>
          <CardHeader title='Profile Details' />
          <form>
            <CardContent sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <ImgStyled src={imgSrc} alt='Profile Pic' />
                <div>
                  {(photoLoaded) &&
                    <ButtonStyled component='label' variant='contained' htmlFor='account-settings-upload-image'
                      onClick={savePhoto}>
                      Save
                    </ButtonStyled>}
                  {(!photoLoaded) &&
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
                    </ButtonStyled>}
                  <ResetButtonStyled color='secondary' variant='tonal' onClick={handleInputImageReset}>
                    Reset
                  </ResetButtonStyled>
                  <Typography sx={{ mt: 4, color: 'text.disabled' }}>Allowed PNG or JPEG. Max size of 800K.</Typography>
                </div>
              </Box>
            </CardContent>
            <Divider />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='username'
                    placeholder='username'
                    value={formData.username}
                    onChange={e => handleFormChange('username', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='firstname'
                    placeholder='firstname'
                    value={formData.firstname}
                    onChange={e => handleFormChange('firstname', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    type='text'
                    label='lastname'
                    value={formData.lastname}
                    placeholder='lastname'
                    onChange={e => handleFormChange('lastname', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='middlename'
                    placeholder='middlename'
                    type='middlename'
                    value={formData.middlename}
                    onChange={e => handleFormChange('middlename', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <DatePickerWrapper>
                    <DatePicker
                      showYearDropdown
                      showMonthDropdown
                      onChange={e => handleFormChange('dateofbirth', new Date(e as any).toLocaleDateString())}
                      selected={new Date(formData.dateofbirth && formData.dateofbirth.length ? formData.dateofbirth : new Date())}
                      customInput={
                        <CustomTextField
                          fullWidth
                          value={new Date(formData.dateofbirth)}
                          sx={{ mb: 4 }}
                          label='Date Of Birth'
                        // onChange={onChange}
                        />
                      }
                    />
                  </DatePickerWrapper>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    select
                    fullWidth
                    value={formData.gender}
                    sx={{ mb: 4 }}
                    label='Gender'
                    onChange={e => handleFormChange('gender', e.target.value)}
                  >
                    {['Male', 'Female'].map((gender: string) => (
                      <MenuItem key={gender} value={gender}>
                        {gender}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='address1'
                    placeholder='Address Line1'
                    value={formData.address1}
                    onChange={e => handleFormChange('address1', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='Address Line2'
                    placeholder='Address Line2'
                    value={formData.address2}
                    onChange={e => handleFormChange('address2', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='Door Or Building Number'
                    placeholder='Door Or Building Number'
                    value={formData.door_building_num}
                    onChange={e => handleFormChange('door_building_num', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='Postal Code (ZIP)'
                    placeholder='Postal Code (ZIP)'
                    value={formData.postal_code}
                    onChange={e => handleFormChange('postal_code', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={formData.country_code}
                    label='Select A Country'
                    onChange={(e) => {
                      handleFormChange('country_code', e.target.value)
                    }}
                  >
                    {Country.getAllCountries().map((country_: any) => (
                      <MenuItem key={country_.name} value={country_.isoCode}>
                        {country_.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={formData.country_state_name}
                    label='Country State Name'
                    onChange={(e) => {
                      handleFormChange('country_state_name', e.target.value)
                    }}
                  >
                    {formData.country_code && State.getStatesOfCountry(formData.country_code).map((state_: any) => (
                      <MenuItem key={state_.name} value={state_.isoCode}>
                        {state_.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={formData.city_name}
                    label='City Name'
                    onChange={(e) => {
                      handleFormChange('city_name', e.target.value)
                    }}
                  >

                    {formData.country_code && formData.country_state_name && City.getCitiesOfState(formData.country_code, formData.country_state_name).map((countryCity: any) => (
                      <MenuItem key={countryCity.name} value={countryCity.name}>
                        {countryCity.name}
                      </MenuItem>
                    ))}

                  </CustomTextField>
                </Grid>
                {/* <Grid item xs={12} sm={6}> */}
                  {/* <CustomTextField
                    sx={{ mb: 4 }}
                    select
                    fullWidth
                    value={formData.nationality_code}
                    label='Select A Nationality Country'
                    onChange={(e) => {
                      handleFormChange('nationality_code', e.target.value)
                    }}
                  >
                    {Country.getAllCountries().map((nationality_: any) => (
                      <MenuItem key={nationality_.name} value={nationality_.isoCode}>
                        {nationality_.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </Grid> */}
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='Mobile Number'
                    placeholder='mobilenumber'
                    value={formData.mobilenumber}
                    onChange={e => handleFormChange('mobilenumber', e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <CustomTextField
                    fullWidth
                    label='email'
                    placeholder='email'
                    value={formData.email}
                    onChange={e => handleFormChange('email', e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} sx={{ pt: theme => `${theme.spacing(6.5)} !important` }}>
                  <Button variant='contained' sx={{ mr: 4 }} onClick={() => updateProfile(formData)}>
                    Save Changes
                  </Button>
                  <Button type='reset' variant='tonal' color='secondary' onClick={() => setFormData(initialData)}>
                    Reset
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </form>
        </Card>
      </Grid>

      {/* Delete Account Card */}
      <Grid item xs={12}>
        <Card>
          <CardHeader title='Delete Account' />
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Box sx={{ mb: 4 }}>
                <FormControl>
                  <Controller
                    name='checkbox'
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                      <FormControlLabel
                        label='I confirm my account deactivation'
                        sx={{ '& .MuiTypography-root': { color: errors.checkbox ? 'error.main' : 'text.secondary' } }}
                        control={
                          <Checkbox
                            {...field}
                            size='small'
                            name='validation-basic-checkbox'
                            sx={errors.checkbox ? { color: 'error.main' } : null}
                          />
                        }
                      />
                    )}
                  />
                  {errors.checkbox && (
                    <FormHelperText
                      id='validation-basic-checkbox'
                      sx={{ mx: 0, color: 'error.main', fontSize: theme => theme.typography.body2.fontSize }}
                    >
                      Please confirm you want to delete account
                    </FormHelperText>
                  )}
                </FormControl>
              </Box>
              <Button variant='contained' color='error' type='submit' disabled={errors.checkbox !== undefined}>
                Deactivate Account
              </Button>
            </form>
          </CardContent>
        </Card>
      </Grid>

      {/* Deactivate Account Dialogs */}
      <Dialog fullWidth maxWidth='xs' open={open} onClose={handleClose}>
        <DialogContent
          sx={{
            pb: theme => `${theme.spacing(6)} !important`,
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Box
            sx={{
              display: 'flex',
              textAlign: 'center',
              alignItems: 'center',
              flexDirection: 'column',
              justifyContent: 'center',
              '& svg': { mb: 6, color: 'warning.main' }
            }}
          >
            <Icon icon='tabler:alert-circle' fontSize='5.5rem' />
            <Typography>Are you sure you would like to cancel your subscription?</Typography>
          </Box>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Button variant='contained' sx={{ mr: 2 }} onClick={() => handleConfirmation('yes')}>
            Yes
          </Button>
          <Button variant='tonal' color='secondary' onClick={() => handleConfirmation('cancel')}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog fullWidth maxWidth='xs' open={secondDialogOpen} onClose={handleSecondDialogClose}>
        <DialogContent
          sx={{
            pb: theme => `${theme.spacing(6)} !important`,
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              '& svg': {
                mb: 8,
                color: userInput === 'yes' ? 'success.main' : 'error.main'
              }
            }}
          >
            <Icon fontSize='5.5rem' icon={userInput === 'yes' ? 'tabler:circle-check' : 'tabler:circle-x'} />
            <Typography variant='h4' sx={{ mb: 5 }}>
              {userInput === 'yes' ? 'Deleted!' : 'Cancelled'}
            </Typography>
            <Typography>
              {userInput === 'yes' ? 'Your subscription cancelled successfully.' : 'Unsubscription Cancelled!!'}
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions
          sx={{
            justifyContent: 'center',
            px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
            pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
          }}
        >
          <Button variant='contained' color='success' onClick={handleSecondDialogClose}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  )
}

export default TabAccount
