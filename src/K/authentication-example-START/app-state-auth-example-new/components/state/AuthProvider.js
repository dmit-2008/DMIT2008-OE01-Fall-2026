import { useState, useContext, createContext } from 'react'

import { login } from '@/utils/api/auth'

export const AuthenticationContext = createContext({})

export const useAuth = () =>{
    const context = useContext(AuthenticationContext)
    if(!context){
        throw new Error(`useAuth must be used within AuthProvider`)
    }
    return context
}

export default function AuthProvider({ children }) {
    const [token, setToken] = useState("")
    const [user, setUser] = useState()
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    const signIn = ({ email, password }) => {
        return login({ email, password }).then((loginData) => {
            setIsAuthenticated(true)
            setToken(loginData.accessToken)
            setUser(loginData.user)
        })
    }

    // clear the login details
    const signOut = () => {
        setIsAuthenticated(false)
        setUser()
        setToken("")
    }

    return <AuthenticationContext.Provider
        value={{ token, user, isAuthenticated, signIn, signOut }}>
        {children}
    </AuthenticationContext.Provider>

}