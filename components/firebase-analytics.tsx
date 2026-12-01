'use client'

import { getAnalytics, isSupported } from 'firebase/analytics'
import { initializeApp } from 'firebase/app'
import { useEffect } from 'react'

const firebaseConfig = {
  apiKey: 'AIzaSyDsE4nh0-cihc2jGRtiF_OtTXS7DMOIYEU',
  authDomain: 'alexgoodart.firebaseapp.com',
  projectId: 'alexgoodart',
  storageBucket: 'alexgoodart.firebasestorage.app',
  messagingSenderId: '104663330858',
  appId: '1:104663330858:web:3500aa237d91dde8025353',
  measurementId: 'G-WN2C1HZ3YG',
}

export function FirebaseAnalytics() {
  useEffect(() => {
    isSupported().then((supported) => {
      if (supported) getAnalytics(initializeApp(firebaseConfig))
    }).catch((error) => {
      console.warn('Firebase Analytics could not start.', error)
    })
  }, [])

  return null
}
