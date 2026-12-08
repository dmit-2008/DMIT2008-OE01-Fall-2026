import { useState, useContext, createContext } from 'react'

import Snackbar from '@mui/material/Snackbar'
import MuiAlert from '@mui/material/Alert'

export const AppNotificationContext = createContext({})

export function useNotification(){
    const context = useContext(AppNotificationContext)
    if(!context){
        throw new Error("useNotification must be used within AppNotification")
    }
    return context
}

export default function AppNotification(props) {
    const [open, setOpen] = useState(false)
    const [text, setText] = useState('')
    const [severity, setSeverity] = useState('success')

    // close alert action
    const handleClose = (reason) => {
        if (reason === 'clickaway') {
            return
        }
        // turn off the alert
        setOpen(false)
    }

    // set severity and message to be passed to all other components
    const showNotification = ({ message, severity }) => {
        setText(message)
        setSeverity(severity)
        // turn on the alert
        setOpen(true)
    }

    return <AppNotificationContext.Provider value={{showNotification}}>
        {props.children}
        <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
            <MuiAlert
                elevation={6}
                variant="filled"
                onClose={handleClose}
                severity={severity}
                sx={{ width: '100%' }}
            >{text}</MuiAlert>
        </Snackbar>
    </AppNotificationContext.Provider>
}