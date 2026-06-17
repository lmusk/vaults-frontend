// ** React Imports
import { useEffect, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Input from '@mui/material/Input'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import InputLabel from '@mui/material/InputLabel'

// ** Custom Component Imports
import CustomTextField from 'src/@core/components/mui/text-field'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Third Party Components
import { EditorState } from 'draft-js'
// @ts-ignore
import { stateToHTML } from 'draft-js-export-html'

// ** Custom Components Imports
import ReactDraftWysiwyg from 'src/@core/components/react-draft-wysiwyg'

// ** Styled Component Imports
import { EditorWrapper } from 'src/@core/styles/libs/react-draft-wysiwyg'

// ** Types
import { MailComposeType, FieldMenuItems } from 'src/types/apps/emailTypes'

// ** Styles
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css'
import { send_mail } from 'src/_api'
import toast from 'react-hot-toast'

const ComposePopup = (props: MailComposeType) => {
    // ** Props
    const { mdAbove, composeOpen, composePopupWidth, toggleComposeOpen, item } = props

    // ** States
    const [emailTo, setEmailTo] = useState<string>(item ? item.userID.email : "")
    const [subjectValue, setSubjectValue] = useState<string>('')
    const [messageValue, setMessageValue] = useState(EditorState.createEmpty())

    const handlePopupClose = () => {
        toggleComposeOpen()
        setSubjectValue('')
        setMessageValue(EditorState.createEmpty())
    }
    const sendMail = async () => {
        const mailContent = stateToHTML(messageValue.getCurrentContent()) as string;
        if (!emailTo || !subjectValue || !mailContent) {
            return;
        }
        const sendData = {
            emailTo,
            subject: subjectValue,
            message: mailContent,
            serverID: item?.serverID as number
        }
        // @ts-ignore
        const rdata = await send_mail(sendData);
        if(rdata.status){
            toast.success(rdata.message);
        }
        handlePopupClose();
    }
    useEffect(() => {
        setEmailTo(item ? item.userID.email : "")
    }, [item])

    return (
        <Drawer
            hideBackdrop
            elevation={18}
            anchor='bottom'
            open={composeOpen}
            variant='temporary'
            onClose={toggleComposeOpen}
            sx={{
                top: 'auto',
                left: 'auto',
                display: 'block',
                bottom: theme => theme.spacing(5),
                zIndex: theme => theme.zIndex.drawer + 1,
                right: theme => theme.spacing(mdAbove ? 6 : 4),
                '& .Mui-focused': { boxShadow: 'none !important' },
                '& .MuiDrawer-paper': {
                    borderRadius: 1,
                    position: 'static',
                    width: composePopupWidth
                }
            }}
        >
            <Box
                sx={{
                    px: 5,
                    py: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'action.hover'
                }}
            >
                <Typography variant='h5' sx={{ fontWeight: 500 }}>
                    Compose Mail
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton sx={{ p: 1 }} onClick={handlePopupClose}>
                        <Icon icon='tabler:x' fontSize={20} />
                    </IconButton>
                </Box>
            </Box>
            <Box
                sx={{
                    px: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: theme => `1px solid ${theme.palette.divider}`
                }}
            >
                <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                    <div>
                        <InputLabel
                            htmlFor='email-to-select'
                            sx={{ mr: 3, fontSize: theme => theme.typography.body2.fontSize, lineHeight: 1.539 }}
                        >
                            To:
                        </InputLabel>
                    </div>

                    <CustomTextField
                        autoComplete='new-password'
                        fullWidth
                        aria-readonly
                        value={emailTo}
                        sx={{
                            '& .MuiFilledInput-root.MuiInputBase-sizeSmall': { border: '0 !important', p: '0 !important' },
                            '& .MuiFilledInput-input.MuiInputBase-inputSizeSmall': {
                                px: theme => `${theme.spacing(1.5)} !important`,
                                py: theme => `${theme.spacing(2.125)} !important`
                            }
                        }}
                    />
                </Box>
            </Box>
            <Box
                sx={{
                    px: 5,
                    display: 'flex',
                    alignItems: 'center',
                    borderBottom: theme => `1px solid ${theme.palette.divider}`
                }}
            >
                <div>
                    <InputLabel
                        htmlFor='email-subject-input'
                        sx={{ mr: 3, fontSize: theme => theme.typography.body2.fontSize, lineHeight: 1.539 }}
                    >
                        Subject:
                    </InputLabel>
                </div>
                <Input
                    fullWidth
                    value={subjectValue}
                    id='email-subject-input'
                    onChange={e => setSubjectValue(e.target.value)}
                    sx={{ '&:before, &:after': { display: 'none' }, '& .MuiInput-input': { py: 2.125 } }}
                />
            </Box>
            <EditorWrapper
                sx={{
                    '& .rdw-editor-wrapper .rdw-editor-main': { px: 5 },
                    '& .rdw-editor-wrapper, & .rdw-option-wrapper': { border: 0 }
                }}
            >
                <ReactDraftWysiwyg
                    editorState={messageValue}
                    onEditorStateChange={editorState => setMessageValue(editorState)}
                    placeholder='Write your message...'
                    toolbar={{
                        options: ['inline', 'list'],
                        inline: {
                            inDropdown: false,
                            options: ['bold', 'italic', 'underline']
                        },
                        list: {
                            inDropdown: false,
                            options: ['unordered', 'ordered']
                        },
                        link: {
                            inDropdown: false,
                            options: ['link']
                        }
                    }}
                />
            </EditorWrapper>
            <Box
                sx={{
                    py: 4,
                    px: 5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderTop: theme => `1px solid ${theme.palette.divider}`
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Button variant='contained' onClick={sendMail} sx={{ '& svg': { mr: 2 } }}>
                        <Icon icon='tabler:send' fontSize='1.125rem' />
                        Send
                    </Button>
                </Box>
            </Box>
        </Drawer>
    )
}

export default ComposePopup
