import React from 'react'
import { Slot } from 'expo-router'
import { AccessibilityProvider } from '../context/AccessibilityContext'

export default function RootLayout(){
  return (
    <AccessibilityProvider>
      <Slot />
    </AccessibilityProvider>
  )
}
