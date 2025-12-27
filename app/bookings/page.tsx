'use client'

import getStripe from '@/app/lib/stripe-client'
import { useSearchParams } from 'next/navigation'
import { useEffect, Suspense } from 'react'

function StripePayButtonContent() {
  const searchParams = useSearchParams()
  const checkoutSessionId = searchParams.get('cId')

  useEffect(() => {
    if (checkoutSessionId) {
      console.log(checkoutSessionId)
      getStripe().then((stripe) => {
        stripe?.redirectToCheckout({
          sessionId: checkoutSessionId,
        })
      })
    }
  }, [checkoutSessionId])

  return (
    <div className="flex h-svh items-center justify-center">
      <p>Loading...</p>
    </div>
  )
}

export default function StripePayButton() {
  return (
    <Suspense fallback={
      <div className="flex h-svh items-center justify-center">
        <p>Loading...</p>
      </div>
    }>
      <StripePayButtonContent />
    </Suspense>
  )
}
