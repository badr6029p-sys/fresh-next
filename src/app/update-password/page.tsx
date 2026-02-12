"use client"

import React, { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Key } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'

const schema = z.object({
  currentPassword: z.string().min(6, 'Current password required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
})

export default function UpdatePassword() {
  const [load, setLoad] = useState(false)

  const form = useForm({
    defaultValues: { currentPassword: '', newPassword: '' },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  async function submitForm(values: z.infer<typeof schema>) {
    try {
      setLoad(true)
      const token = localStorage.getItem('token')
      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/users/updateMyPassword',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        }
      )
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.message)
        return
      }
      toast.success('Password updated successfully')
    } catch (err) {
      toast.error('Something went wrong')
    } finally {
      setLoad(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md">
        <CardHeader className="text-center bg-green-50 rounded-t-2xl">
          <CardTitle className="text-2xl font-bold text-green-700">Change Password</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="flex items-center gap-2">
                    <Key className="w-5 h-5 text-gray-400" />
                    Current Password
                  </FieldLabel>
                  <Input type="password" {...field} placeholder="Current Password" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>New Password</FieldLabel>
                  <Input type="password" {...field} placeholder="New Password" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button disabled={load} className="w-full bg-green-500">
              {load ? 'Updating...' : 'Update Password'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
