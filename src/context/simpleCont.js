import React, { useContext, useEffect, useState } from "react"
import secureLocalStorage from "react-secure-storage"

const Context = React.createContext({})
const Provider = props => {

  

    return (
        <Context.Provider
            value={{
                
            }}>
            {props.children}
        </Context.Provider>
    )
}

export const usesimpleCont = () => useContext(Context)
export default { Context, Provider }