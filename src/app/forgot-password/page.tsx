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
import { Mail } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'
import { useRouter } from 'next/navigation'

const schema = z.object({
  email: z.string().email('Invalid email'),
})

export default function ForgotPassword() {
  const router = useRouter()
  const [load, setLoad] = useState(false)

  const form = useForm({
    defaultValues: { email: '' },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  async function submitForm(values: z.infer<typeof schema>) {
    try {
      setLoad(true)
      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: values.email }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message)
        return
      }

      toast.success('Reset code sent to your email')
      localStorage.setItem('resetEmail', values.email)
      router.push('/verify-code')
    } catch {
      toast.error('Something went wrong')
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
            Forgot Password
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="flex gap-2 items-center">
                    <Mail className="w-5 h-5 text-gray-400" />
                    Email
                  </FieldLabel>
                  <Input {...field} placeholder="Enter your email" />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button disabled={load} className="w-full bg-green-500">
              {load ? 'Sending...' : 'Send Code'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
