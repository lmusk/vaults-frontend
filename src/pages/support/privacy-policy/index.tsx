// ** MUI Imports
import { CardContent, Grid, Card, CardHeader, Typography, Stack } from '@mui/material'
import { Theme, useTheme } from '@mui/material/styles'

// ** Custom Components Import
import PageHeader from 'src/@core/components/page-header'

const PrivacyContents = {
  main: `We have created this privacy statement in order to demonstrate our firm commitment to privacy. This document discloses our information gathering and usage practices. This Privacy Policy (“Privacy Policy”) applies to the Vaults application/product and other services provided by VAULTS CARDI INFORMATION TECHNOLOGY L.L.C (hereinafter referred as the “firm” or “We”). The purpose of Privacy Policy is to ensure continuing commitment to the privacy of Personal Information provided by those visiting, registering, and interacting with the said website; further, for the purpose of this Privacy Policy, Personal Information shall mean, any and all, information collected in accordance with this Privacy Policy. The terms “users” or “you” as used in this Privacy Policy, refer to Persons, who access or use the Website and share their Personal Information security is critical to our business. We work to protect the security of your information during transmission by using appropriate software, which encrypts information you input. We store information gathered on secure computers. The number of employees involved in the management of the cloud infrastructure that have physical access to these computers is limited. We use advanced security technology to prevent our computers from being accessed by unauthorized persons. We have also implemented information security practices and standards and have in place comprehensively documented information security programmes and policies containing managerial, technical, operational and physical security measures that are in compliance with the International regulations`,
  subsection1: {
    content1: 'Personal information collected from you may include your name, postal address, email address, landline or mobile telephone number, bank details, payments details, location details as well as other sensitive personal information. If you use our web sites, we may also collect information about you or your computer when you browse to allow you to use the services available.',
    content2: 'We may store your browsing information, primarily, to provide services and features that most likely meet your needs, and to customize our website to make your experience safer and easier. More importantly, while doing so we collect personal information from you that we consider necessary for achieving this purpose.',
    content3: 'We may track certain information about you based upon your behaviour on our Website.We use this information to do internal research on our users’ demographics, interests, and behaviour to better understand, protect and serve our users.This information is compiled and analysed on an aggregated basis.This information may include the URL that you just came from(whether this URL is on our website or not), which URL you next go to(whether this URL is on our website or not), your computer browser information, and your IP address.',
    content4: 'We may collect information to understand the customer or client expectation and behaviour.If you choose to post reviews and tips about our services or post messages or leave feedback, we retain this information as necessary to resolve disputes, provide customer support and troubleshoot problems as permitted by law.The email address/ phone information that you provide on the Website may be used to contact you about service offers from us.We may also use that information to let you know of additional products and services from other companies that you might be interested in. If you do not wish to receive these kinds of communications, you may not opt to receive such communication or unsubscribe at a later stage.',
    content5: '➔ To provide the requested services and in optimization of our \n➔ To contact / communicate you from time to time with critical user or service updates or other information important for our services \n➔ To customize, measure and improve our services, content and advertising \n➔ To promote the services or special offers or promotions related to our website and services or those of our subsidiaries and / or affiliates \n➔ To compare information for accuracy, and verify it with third parties \n➔ To prevent illegal activity ➔ For the enforcement of this Privacy Policy and / or our Terms or any other purpose referenced herein or therein.'
  },
  subsection2: {
    content1: 'We may gather certain information about the User, such as Internet protocol (IP) addresses, domain name, browser type, operating system, the date and time of the visit and the pages visited. We make no attempt to link these addresses with the identity of individuals visiting our website unless an attempt to damage the Website has been detected. We may use your IP address to help diagnose problems with our server, or to administer our web sites. We may conduct analyses of user traffic to measure the use of our sites and to improve the content of our web sites and our services',
    content2: 'We use data collection devices such as “cookies” on certain pages of the Website to help analyse our web page flow, measure promotional effectiveness, and promote trust and safety. We use both “session ID cookies or session cookies” and “persistent cookies.” We use session cookies to make it easier for you to navigate the Website. A session cookie expires when you close your browser. If you check “remember me on this computer” when logging in to the Website, we also set a persistent cookie to store your username passwords, so you do not have to enter it more than once. The persistent cookie also enables us to track and target the interests of users to enhance the experience on the Website. The persistent cookie is removed when you uncheck the “remember my email address” check box. For avoidance of doubt, it is clarified that some of our business partners (such as advertisers) use cookies on the Website. We have no access to or control over these cookies. This Privacy Policy covers the use of cookies by us only and does not cover the use of cookies by any advertisers',
  },
  subsection3: {
    content1: 'We use appropriate administrative, technical, and physical measures to safeguard personal information against loss, theft and unauthorised uses, access or modifications. If you are a user of our websites and have a password, you should not share your password with anyone else.',
    content2: 'Our website has stringent security measures in place to protect the loss, misuse, and alteration of the information under our control. Whenever you change or access your account information, we offer the use of a secure server. Once your information is in our possession we adhere to strict security guidelines, protecting it against unauthorized access. For example, we use “Public Key Cryptography” to ensure that all transfers of user data and transactions are encrypted and secured, as per SSL (Secure Sockets Layer) criteria, we use SHA-2 family of Secure Hash Algorithms to secure user passwords etc.',
    content3: 'However, it remains each user’s responsibility:',
    content4: '➔ To protect against unauthorized access to your use of the Website \n➔ To ensure no-one else uses the Website while the user’s machine is “logged on” to the Website service \n➔ To log off or exit from Website when not using it \n➔ Where relevant, to keep his/her password or other access information',
    content5: 'All Personal Information submitted to us is stored on a secure server.'
  },
  subsection4: {
    content1: 'If we are required to intercept, disclose, monitor and/or store your Sensitive Personal Information:',
    content2: '➔ By law Pursuant to direction/order of any governmental/regulatory authority or court \n➔ To conduct our business \n➔ To secure our systems \n➔ To enforce our own rights',
    content3: 'We will do so in the manner prescribed by legislation. Such interception, disclosure, monitoring and storage may take place without your knowledge. In that case, we will not be liable to you or any third party for any damages however arising from such interception, disclosure, monitoring and storage. In order to ensure that all our users comply with the user rules, we may monitor your Sensitive Personal Information to the extent that this may be required to determine compliance and/or to identify instances of non-compliance',
    content4: 'To ensure that the security and integrity of our Services are safeguarded, we may monitor your Sensitive Personal Information. This monitoring may include (without limitation) the filtering of incoming and outgoing electronic data messages to identify, limit and/or prevent the transmission of spam, viruses and/or unlawful, defamatory, obscene or otherwise undesirable material or content.',
    content5: 'Companies may send emails and/or SMS to you in connection with the provision of agreed services & products and this Privacy Policy. We may under certain circumstances procure an element of the Services from a third-party service provider, for example we may use third party advertising companies to serve advertisements about our Services. To the extent that it may be necessary, and solely for the purposes of providing the Service to you, you agree that we may disclose to such third parties any of your Sensitive Personal Information that may be necessary for the procurement of services relating to advertisements from the third party. These companies may also use information (including your name, address, email address or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you. Company itself or through these third parties may send emails / SMS / such other means to communicate / advertise its services / products etc. to you. More information about this practice and your choices about not having this information used by these companies would be available with the respective third parties.',
    content6: 'Please be aware that the company does not control the acts of its users. All users should be aware that, when they disclose personal information such as their actual name, store’s name, e-mail address, etc. to third parties, the information may be collected and used by others to send that person unsolicited e-mail from other parties, outside of the company. In the event that you encounter any person is improperly collecting or using information about users, please contact us by emailing at support@Vaults.in'
  },
  subsection5: {
    content1: 'By using this Website and/or by providing your information, you hereby consent to the collection and use of the information you disclose on the Website in accordance with this Privacy Policy, including but not limited to your consent for sharing your information as per this Privacy Policy.',
    content2: 'If you do not agree please do not use or access our website. By mere use of the Website, you expressly consent to our use and disclosure of your personal information in accordance with this Privacy Policy. This Privacy Policy is incorporated into and subject to the Terms of Use.',
    content3: 'We reserve the right to change our Privacy Policy, without prior notice, at our sole discretion. Please review our Privacy Policy periodically to be aware of any changes.',
    content4: 'Our site’s registration form requires you to provide us contact information. We may use your contact information from the registration form to send you information about our firm and promotional material from some of our affiliated partners. Your contact information is also used to contact you when necessary. You may ask us to show you the personal information we hold about you and to make corrections to it. You can access and correct any of the personal information we hold about you by writing to us at support@Vaults.in. If you wish to have your registration removed from our directory for any reason, you may send us an email requesting this.',
    content5: 'We retain your personal Information as long as is necessary for the purposes to which you consent under this Privacy Policy, or as is required by applicable law, and then we will delete it.',
  },
  subsection6: {
    content1: 'You will have to provide the source of funds to use our services. We use third party providers for the services and have no control over these services. We use commercially reasonable efforts to make sure that your payment source information is kept strictly confidential by using only third-party services that use industry standard encryption technology to protect your payment source information from unauthorized use. However, you understand and agree that we are in no way responsible for any misuse of your payment source information.'
  }

}

const PrivacyPolicy = () => {
  // ** Hook
  const theme = useTheme()

  return (
    <>
      <PageHeader
        title={
          <Typography variant='h1' color={`${theme.palette.primary.main} `} sx={{ mb: 5 }}>
            PRIVACY POLICY
          </Typography>
        }
      />
      <Grid container spacing={6}>
        <Grid item xs={12} lg={12} sm={12} display='grid' gap={5}>
          <Card>
            <CardContent>
              <Grid container spacing={5}>
                <Stack sx={{ padding: 5 }} gap={5}>
                  <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.main}</Typography>
                </Stack>
              </Grid>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='COLLECTION AND USE OF PERSONAL INFORMATION'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection1.content1}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection1.content2}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection1.content3}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection1.content4}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3, fontWeight: 'bold', color: `${theme.palette.primary.main}` }}>We may use your Personal Information for the following purposes:</Typography>
                <Typography sx={{ fontSize: 14, padding: 3, whiteSpace: 'pre-line', px: 20 }}>{PrivacyContents.subsection1.content5}</Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='WEBSITE USAGE & COOKIES'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection2.content1}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection2.content2}</Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='SECURITY OF PERSONAL INFORMATION'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection3.content1}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection3.content2}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection3.content3}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3, whiteSpace: 'pre-line', px: 20 }}>{PrivacyContents.subsection3.content4}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection3.content5}</Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='DISCLOSURE TO THIRD PARTY'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3, fontWeight: 'bold' }}>General exceptions</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection4.content1}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3, whiteSpace: 'pre-line', px: 20 }}>{PrivacyContents.subsection4.content2}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection4.content3}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection4.content4}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection4.content5}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection4.content6}</Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='YOUR CONSENT'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content1}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content2}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content3}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content4}</Typography>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content5}</Typography>
              </Stack>
            </CardContent>
          </Card>
          <Card>
            <CardHeader
              title='PAYMENT SOURCES'
              color='red'
              sx={{
                margin: theme.spacing(5),
                borderBottom: 1,
                borderBottomStyle: 'dashed',
                borderColor: `${theme.palette.primary.main} `,
                "& .MuiTypography-root": {
                  color: `${theme.palette.primary.main}`,
                  fontSize: '30px',
                  fontWeight: 'bold',
                }
              }}
            />
            <CardContent>
              <Stack gap={5}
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
                }}>
                <Typography sx={{ fontSize: 14, padding: 3 }}>{PrivacyContents.subsection5.content1}</Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default PrivacyPolicy
