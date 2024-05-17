import React, { useContext, useState } from "react"
import AuthContext, { useAuthContext } from "./auth"

const Context = React.createContext({})
const Provider = props => {
    const { logout, userData, setUserData } = useAuthContext()
    const [businessInsights, setBusinessInsights] = useState(null)
    const [businessDataLoading, setBusinessDataLoading ] = useState(false)

    return (
        <Context.Provider
          value={{
            businessInsights,
            setBusinessInsights,
            businessDataLoading,
            setBusinessDataLoading
          }}>
          {props.children}
        </Context.Provider>
    )
}

export const useBusinessContext = () => useContext(Context)
export default { Context, Provider }