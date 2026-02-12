'use client'
import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { KeyRound } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'
import { useRouter } from 'next/navigation'

const schema = z.object({
  resetCode: z.string().min(6, 'Invalid code'),
})

export default function VerifyCode() {
  const router = useRouter()
  const [load, setLoad] = useState(false)

  const form = useForm({
    defaultValues: { resetCode: '' },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  async function submitForm(values: z.infer<typeof schema>) {
    try {
      setLoad(true)
      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ resetCode: values.resetCode }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message)
        return
      }

      toast.success('Code verified successfully')
      localStorage.setItem('resetVerified', 'true')
      router.push('/reset-password')
    } catch {
      toast.error('Invalid code')
    } finally {
      setLoad(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-md">
        <CardHeader className="text-center bg-green-50">
          <CardTitle className="text-2xl font-bold text-green-700">
            Verify Code
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            <Controller
              name="resetCode"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="flex gap-2 items-center">
                    <KeyRound className="w-5 h-5 text-gray-400" />
                    Reset Code
                  </FieldLabel>
                  <Input {...field} placeholder="Enter reset code" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button disabled={load} className="w-full bg-green-500">
              {load ? 'Verifying...' : 'Verify'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
