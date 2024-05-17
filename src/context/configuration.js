/* eslint-disable react/prop-types */
import React from 'react'

const Context = React.createContext({})

export const Provider = props => {
  const { loading = null, data = null, error = null } = {}
  const value =
    loading || error || !data?.configuration ? {} : data?.configuration

  return <Context.Provider value={value}>{props.children}</Context.Provider>
}
export default { Context, Provider }
