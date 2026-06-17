import { MenuItem } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'
import { Controller } from 'react-hook-form'

const NoINR = ({ control, errors, merchantId }: any) => {
  return (
    <>
      <Controller
        name='merchantClientID'
        control={control}
        render={({ field: { value, onChange } }) => (
          <CustomTextField
            fullWidth
            select
            value={value}
            sx={{ mb: 4 }}
            label='Merchant Client ID'
            onChange={onChange}
            placeholder='Merchant Client ID'
            error={Boolean(errors['merchantClientID'])}
            {...(errors['merchantClientID'] && {
              helperText: errors['merchantClientID']?.message
            })}
          >
            {merchantId.map((em: any, index: number) => (
              <MenuItem key={index} value={em.MerchantID} style={{ textTransform: 'capitalize' }}>
                {em.MerchantID}
              </MenuItem>
            ))}
          </CustomTextField>
        )}
      />
      <Controller
        name='pspTransferType'
        control={control}
        rules={{ required: true }}
        render={({ field: { value, onChange } }) => (
          <CustomTextField
            fullWidth
            select
            value={value}
            sx={{ mb: 4 }}
            label='PSP Transfer Type'
            onChange={onChange}
            placeholder='PSP Transfer Type'
            error={Boolean(errors['pspTransferType'])}
            {...(errors['pspTransferType'] && {
              helperText: errors['pspTransferType']?.message
            })}
          >
            {['PAYOUT'].map((em: string, index: number) => (
              <MenuItem key={index} value={em} style={{ textTransform: 'capitalize' }}>
                {em}
              </MenuItem>
            ))}
          </CustomTextField>
        )}
      />
    </>
  )
}

const INR_noICEP = ({ control, errors, transferTypes, merchantId }: any) => {
  return (
    <>
      <Controller
        name='merchantClientID'
        control={control}
        render={({ field: { value, onChange } }) => (
          <CustomTextField
            fullWidth
            select
            value={value}
            sx={{ mb: 4 }}
            label='Merchant Client ID'
            onChange={onChange}
            placeholder='Merchant Client ID'
            error={Boolean(errors['merchantClientID'])}
            {...(errors['merchantClientID'] && {
              helperText: errors['merchantClientID']?.message
            })}
          >
            {merchantId.map((em: any, index: number) => (
              <MenuItem key={index} value={em.MerchantID} style={{ textTransform: 'capitalize' }}>
                {em.MerchantID}
              </MenuItem>
            ))}
          </CustomTextField>
        )}
      />
    </>
  )
}

// const INR_ICEP = ({ control, errors }: { control: any; errors: any }) => {
//   return (
//     <>
//       <Controller
//         name='emailAddress'
//         control={control}
//         render={({ field: { value, onChange } }) => (
//           <CustomTextField
//             type='email'
//             fullWidth
//             value={value}
//             sx={{ mb: 4 }}
//             label='Email Address'
//             onChange={onChange}
//             error={Boolean(errors['emailAddress'])}
//             {...(errors['emailAddress'] && {
//               helperText: errors['emailAddress']?.message
//             })}
//           />
//         )}
//       />
//       <Controller
//         name='mobileNumber'
//         control={control}
//         render={({ field: { value, onChange } }) => (
//           <CustomTextField
//             fullWidth
//             value={value}
//             sx={{ mb: 4 }}
//             label='Mobile Number'
//             type='number'
//             onChange={onChange}
//             placeholder=''
//             error={Boolean(errors['mobileNumber'])}
//             {...(errors['mobileNumber'] && {
//               helperText: errors['mobileNumber']?.message
//             })}
//           />
//         )}
//       />
//     </>
//   )
// }
export default (props: {
  control: any
  errors: any
  pspName: string
  currency: any
  transferTypes: any[]
  merchantId: any[]
}) => {
  const { pspName, currency, control, errors, transferTypes } = props

  return (
    <>
      {currency?.label !== 'INR' ? (
        <NoINR {...props} />
      ) : (
        <>
          {pspName?.indexOf('ICEP') === -1 && <INR_noICEP {...props} />}

          <Controller
            name='transferType'
            control={control}
            render={({ field: { value, onChange } }) => (
              <CustomTextField
                fullWidth
                select
                value={value}
                sx={{ mb: 4 }}
                label='Transfer Type'
                onChange={onChange}
                placeholder='Transfer Type'
                error={Boolean(errors['transferType'])}
                {...(errors['transferType'] && {
                  helperText: errors['transferType']?.message
                })}
              >
                {transferTypes.map((em: any, index: number) => (
                  <MenuItem key={index} value={em} style={{ textTransform: 'capitalize' }}>
                    {em}
                  </MenuItem>
                ))}
              </CustomTextField>
            )}
          />
        </>
      )}
    </>
  )
}
