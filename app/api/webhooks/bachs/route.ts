import { NextRequest, NextResponse } from 'next/server'
import { db } from '../../../lib/firebase'
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { sendWelcomeEmail } from '../../../lib/email'
import {
  normalizePaymentPlan,
  BOOTCAMP_PRICE_NGN,
  BOOTCAMP_PARTIAL_PRICE_NGN,
  BOOTCAMP_BALANCE_NGN,
  BOOTCAMP_PRICE_USD,
  BOOTCAMP_PARTIAL_PRICE_USD,
  BOOTCAMP_BALANCE_USD,
} from '../../../lib/constants'

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text()
    let event: any = {}
    try {
      event = JSON.parse(rawBody)
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
    }

    const { type, data } = event

    console.log(`[Bachs Webhook] Received event: ${type}`, data)

    if (type === 'checkout.completed' || type === 'collection.succeeded') {
      const checkoutId = data?.checkout_id || data?.id || data?.metadata?.checkout_id
      const meta = data?.metadata || {}
      const cust = data?.customer || {}

      const studentName = meta.student_name || cust.name || 'Chat2Build Student'
      const studentEmail = (meta.student_email || cust.email || '').toLowerCase().trim()
      const studentPhone = meta.student_phone || cust.phone_number || ''

      const rawPlan = meta.payment_plan
      const rawCurrency = (meta.currency || data?.pricing?.currency || 'USD').toUpperCase()
      const rawAmount = Number(
        meta.amount_usd || meta.amount_ngn || data?.pricing?.amount || data?.amount || 0
      )
      const threshold = rawCurrency === 'USD' ? BOOTCAMP_PRICE_USD : BOOTCAMP_PRICE_NGN
      const paymentPlan = rawPlan
        ? normalizePaymentPlan(rawPlan)
        : rawAmount > 0 && rawAmount < threshold
        ? '70%'
        : 'full'
      const paidAmount = paymentPlan === '70%' ? BOOTCAMP_PARTIAL_PRICE_NGN : BOOTCAMP_PRICE_NGN
      const remainingBalance = paymentPlan === '70%' ? BOOTCAMP_BALANCE_NGN : 0
      const paidAmountUsd = paymentPlan === '70%' ? BOOTCAMP_PARTIAL_PRICE_USD : BOOTCAMP_PRICE_USD
      const remainingBalanceUsd = paymentPlan === '70%' ? BOOTCAMP_BALANCE_USD : 0

      if (checkoutId) {
        try {
          const regRef = collection(db, 'registrations')
          const q = query(regRef, where('checkout_id', '==', checkoutId))
          const existingSnap = await getDocs(q)

          if (existingSnap.empty) {
            // Write confirmed payment to Firestore
            const newDoc = await addDoc(regRef, {
              fullname: studentName,
              email: studentEmail,
              phone_number: studentPhone,
              program: meta.program || 'mobile_app_dev',
              amount: paidAmountUsd,
              balance: remainingBalanceUsd,
              amount_usd: paidAmountUsd,
              balance_usd: remainingBalanceUsd,
              amount_ngn: paidAmount,
              balance_ngn: remainingBalance,
              checkout_currency: rawCurrency,
              payment_plan: paymentPlan, // 'full' or '70%'
              currency: 'USD',
              status: 'paid',
              payment_confirmed: true,
              checkout_id: checkoutId,
              isIncluded: false,
              slackInviteSent: false,
              welcomeEmailSent: false,
              createdAt: serverTimestamp(),
              verifiedAt: serverTimestamp(),
              source: meta.source || 'bachs_webhook',
            })

            console.log(`[Bachs Webhook] Payment confirmed and saved to DB for ${studentEmail}`)

            // Send welcome email
            if (studentEmail && studentEmail.includes('@')) {
              try {
                const res = await sendWelcomeEmail({
                  to: studentEmail,
                  name: studentName,
                  checkoutId,
                })
                if (res.success) {
                  await updateDoc(newDoc, { welcomeEmailSent: true })
                }
              } catch (emailErr) {
                console.error('[Bachs Webhook] Failed to send welcome email:', emailErr)
              }
            }
          } else {
            console.log(`[Bachs Webhook] Registration already recorded for checkout ${checkoutId}`)
          }
        } catch (dbErr) {
          console.error('[Bachs Webhook] DB write error:', dbErr)
        }
      }
    }

    // Always return 200 OK to acknowledge receipt
    return NextResponse.json({ received: true })
  } catch (err: any) {
    console.error('[Bachs Webhook Error]:', err)
    return NextResponse.json({ error: 'Webhook processing error' }, { status: 500 })
  }
}
