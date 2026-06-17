import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Step,
  StepLabel,
  Stepper,
  Typography
} from '@mui/material'
// ** Third Party Imports
import * as yup from 'yup'
import toast from 'react-hot-toast'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'

// ** Custom Components Imports
import StepperCustomDot from './uploadComponent/StepperCustomDot'

// ** Styled Components
import StepperWrapper from 'src/@core/styles/mui/stepper'
import { Fragment, useEffect, useState } from 'react'
import FileUploaderRestrictions from './uploadComponent/uploadcomponent'
import FilePreview from './uploadComponent/filepreview'
import { uploadDocument } from 'src/_api'
import { useLoading } from 'src/hooks/useAuth'

const steps1 = [
  {
    title: 'Front Of Document',
    subtitle: ''
  },
  {
    title: 'Back of Document',
    subtitle: 'Setup Information'
  },
  {
    title: 'Upload',
    subtitle: 'Add Social Links'
  }
]

const steps2 = [
  {
    title: 'Screenshot Of Document',
    subtitle: ''
  },
  {
    title: 'Upload',
    subtitle: 'Add Social Links'
  }
]

const defaultAccountValues = {}
const defaultPersonalValues = {}
const defaultSocialValues = {}

const frontSchema = yup.object().shape({})

const backSchema = yup.object().shape({})

const confirmSchema = yup.object().shape({})

interface uploaddocprops {
  handleDialogToggle: () => void
  init: () => void
  open: boolean
  uploadtype: boolean
  documentType: string
}

const UploadDocument = ({ handleDialogToggle, open, documentType, uploadtype, init }: uploaddocprops) => {
  const { setLoading } = useLoading()
  // ** States
  const [activeStep, setActiveStep] = useState<number>(0)

  // ** Hooks
  const { handleSubmit: handleFrontendSubmit } = useForm({
    defaultValues: defaultAccountValues,
    resolver: yupResolver(frontSchema)
  })
  const { handleSubmit: handleBackendSubmit } = useForm({
    defaultValues: defaultPersonalValues,
    resolver: yupResolver(backSchema)
  })
  const { handleSubmit: handleConfirmSubmit } = useForm({
    defaultValues: defaultSocialValues,
    resolver: yupResolver(confirmSchema)
  })

  // Handle Stepper
  const handleBack = () => {
    setActiveStep(prevActiveStep => prevActiveStep - 1)
  }
  const handleReset = async () => {
    // setActiveStep(0)
    handleDialogToggle()
  }
  const onSubmit = async () => {
    if (activeStep === 0) {
      if (!frontfiles.length) {
        return
      }
    }
    if (!uploadtype) {
      if (activeStep === 1) {
        if (!backfiles.length) {
          return
        }
      }
    }

    if (activeStep === (uploadtype ? steps.length : steps.length - 1)) {
      handleDialogToggle()
      let param: any = new FormData()
      param.append('front', frontfiles[0])
      param.append('documentType', documentType)
      if (!uploadtype) {
        param.append('back', backfiles[0])
      } else {
      }
      setLoading(true)
      const rdata = await uploadDocument(param)
      setLoading(false)
      if (rdata.status) {
        init()
        toast.success('Successfully uploaded.')
      } else {
        toast.error('Failed to upload.')
      }
    }
    if (uploadtype) {
      setActiveStep(activeStep + 2)
    } else {
      setActiveStep(activeStep + 1)
    }
  }

  // ** State
  const [frontfiles, setFrontFiles] = useState<File[]>([])
  const [backfiles, setBackFiles] = useState<File[]>([])

  const getStepContent = (step: number) => {
    switch (step) {
      case 0:
        return (
          <form key={0} onSubmit={handleFrontendSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <FileUploaderRestrictions setFiles={setFrontFiles} files={frontfiles} />
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button variant='tonal' color='secondary' disabled>
                  Back
                </Button>
                <Button type='submit' variant='contained'>
                  Next
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      case 1:
        return (
          <form key={1} onSubmit={handleBackendSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <FileUploaderRestrictions setFiles={setBackFiles} files={backfiles} />
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button variant='tonal' color='secondary' onClick={handleBack}>
                  Back
                </Button>
                <Button type='submit' variant='contained'>
                  Next
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      case 2:
        return (
          <form key={2} onSubmit={handleConfirmSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <Grid item xs={12} display={'flex'} alignItems={'center'} justifyContent={'center'}>
                <Typography variant='h3' sx={{ fontWeight: 600, color: 'text.primary' }}>
                  You will upload document?
                </Typography>
              </Grid>
              <FilePreview files={frontfiles} />
              <FilePreview files={backfiles} />
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button variant='tonal' color='secondary' onClick={handleBack}>
                  Back
                </Button>
                <Button type='submit' variant='contained'>
                  Submit
                </Button>
              </Grid>
            </Grid>
          </form>
        )
      default:
        return null
    }
  }

  const renderContent = () => {
    if (activeStep === (uploadtype ? steps.length + 1 : steps.length)) {
      return (
        <Fragment>
          <Typography>All steps are completed!</Typography>
          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Button variant='contained' onClick={handleReset}>
              Close
            </Button>
          </Box>
        </Fragment>
      )
    } else {
      return getStepContent(activeStep)
    }
  }

  const steps = uploadtype ? steps2 : steps1

  useEffect(() => {
    setFrontFiles([])
    setBackFiles([])
    setActiveStep(0)
  }, [documentType])

  return (
    <Dialog fullWidth maxWidth='md' onClose={handleDialogToggle} open={open}>

      <DialogTitle
        component='div'
        sx={{
          textAlign: 'center',
          px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
          pt: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
        }}
      >
        <Typography variant='h3' sx={{ mb: 2 }}>
          {'Upload Document'}
        </Typography>
      </DialogTitle>
      <DialogContent
        sx={{
          px: theme => [`${theme.spacing(5)} !important`, `${theme.spacing(15)} !important`],
          pb: theme => [`${theme.spacing(8)} !important`, `${theme.spacing(12.5)} !important`]
        }}
      >
        <Box
          sx={{
            mt: 4,
            mx: 'auto',
            width: '100%',
            // maxWidth: 360,
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column'
          }}
        >
          <Card>
            <CardContent>
              <StepperWrapper>
                <Stepper activeStep={activeStep}>
                  {steps.map((step, index) => {
                    const labelProps: {
                      error?: boolean
                    } = {}
                    if (index === activeStep) {
                      labelProps.error = false
                      // if (!frontfiles.length && activeStep === 0) {
                      //   labelProps.error = true
                      // } else if (!backfiles.length && activeStep === 1) {
                      //   labelProps.error = true
                      // } else if (activeStep === 2) {
                      //   // labelProps.error = true
                      // } else {
                      //   labelProps.error = false
                      // }
                    }

                    return (
                      <Step key={index}>
                        <StepLabel {...labelProps} StepIconComponent={StepperCustomDot}>
                          <div className='step-label'>
                            <div>
                              <Typography className='step-title'>{step.title}</Typography>
                            </div>
                          </div>
                        </StepLabel>
                      </Step>
                    )
                  })}
                </Stepper>
              </StepperWrapper>
            </CardContent>
          </Card>
          <Divider sx={{ m: '0 !important' }} />
          <CardContent>{renderContent()}</CardContent>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default UploadDocument
