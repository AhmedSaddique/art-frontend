import { UserVerification } from '@/components/UserVerification'
import React, { Suspense } from 'react'

const EmailVerify = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserVerification/>
    </Suspense>
  )
}

export default EmailVerify
