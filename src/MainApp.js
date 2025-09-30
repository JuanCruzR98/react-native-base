import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import { MainNavigation } from './navigation/MainNavigation'

export const MainApp = () => {
  return (
    <NavigationContainer>
        <MainNavigation/>
    </NavigationContainer>
  )
}
