"use client"

import React, { useState, useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { User } from 'lucide-react'
import bgImage from '../../assets/images/light-patten.svg'

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone number'),
})

export default function UpdateUserData() {
  const [load, setLoad] = useState(false)

  const form = useForm({
    defaultValues: { name: '', email: '', phone: '' },
    resolver: zodResolver(schema),
    mode: 'onBlur',
  })

  useEffect(() => {
    const token = localStorage.getItem('token')
    fetch('https://ecommerce.routemisr.com/api/v1/users/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        form.reset({
          name: data.name,
          email: data.email,
          phone: data.phone,
        })
      })
      .catch(err => console.error(err))
  }, [])

  async function submitForm(values: z.infer<typeof schema>) {
    try {
      setLoad(true)
      const token = localStorage.getItem('token')
      const res = await fetch(
        'https://ecommerce.routemisr.com/api/v1/users/updateMe',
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
      toast.success('Profile updated successfully')
    } catch (err) {
      toast.error('Something went wrong')
    } finally {
      setLoad(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center py-10"
      style={{ backgroundImage: `url(${bgImage.src})` }}
    >
      <Card className="w-full max-w-md shadow-xl rounded-2xl border border-gray-100 bg-white/90 backdrop-blur-md">
        <CardHeader className="text-center bg-green-50 rounded-t-2xl">
          <CardTitle className="text-2xl font-bold text-green-700">Update Profile Data</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={form.handleSubmit(submitForm)} className="space-y-5">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="flex items-center gap-2">
                    <User className="w-5 h-5 text-gray-400" />
                    Name
                  </FieldLabel>
                  <Input {...field} placeholder="Enter your name" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Email</FieldLabel>
                  <Input {...field} placeholder="Enter your email" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>Phone</FieldLabel>
                  <Input {...field} placeholder="Enter your phone" />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <Button disabled={load} className="w-full bg-green-500">
              {load ? 'Updating...' : 'Update Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
