'use client'
import React, { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Lock } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'
import { useRouter } from 'next/navigation'

const schema = z
  .object({
    password: z.string().min(6, 'Minimum 6 characters'),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  })

export default function ResetPassword() {
  const router = useRouter()
  const [load, setLoad] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('resetVerified')) {
      router.push('/forgot-password')
    }
  }, [router])

  const form = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  async function submitForm(values: z.infer<typeof schema>) {
    try {
      setLoad(true)
      const email = localStorage.getItem('resetEmail')

      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/auth/resetPassword',
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            newPassword: values.password,
          }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        toast.error(data.message)
        return
      }

      toast.success('Password reset successfully')
      localStorage.clear()
      router.push('/login')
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
            Reset Password
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            {['password', 'confirmPassword'].map(name => (
              <Controller
                key={name}
                name={name as any}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel className="flex gap-2 items-center">
                      <Lock className="w-5 h-5 text-gray-400" />
                      {name === 'password'
                        ? 'New Password'
                        : 'Confirm Password'}
                    </FieldLabel>
                    <Input type="password" {...field} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            ))}

            <Button disabled={load} className="w-full bg-green-500">
              {load ? 'Saving...' : 'Reset Password'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
