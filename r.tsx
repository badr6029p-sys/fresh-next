'use client'
import React from 'react'
import * as z from "zod";
import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { email } from 'zod'
import { Phone } from 'lucide-react'
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { RegisterSchema } from '@/schema/RegisterSchema'
export default function Register() {
  const [load, setload] = useState(false)
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      repassword: '',
      phone: ''
    },
    resolver: zodResolver(RegisterSchema),
    mode: 'onBlur'

  })
  function submitform(values: z.infer<typeof RegisterSchema>) {
    setload(true)
  console.log(values)
  // api call
  setload(false)
  }
  return <>
    <div className='w-1/2 mx-auto rounded-2xl p-5 mt-5 bg-gray-200'>
      <h2 className='text-green-500 font-bold text-2xl'>Register NOW</h2>
      <form onSubmit={form.handleSubmit(submitform)} >
        <div className='mt-3'>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Name :</FieldLabel>
                <Input
                  className='bg-white'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter Name....."
                  autoComplete="on"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

        </div>
        <div className='mt-3'>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>email :</FieldLabel>
                <Input
                  className='bg-white'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter email....."
                  autoComplete="on"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

        </div>
        <div className='mt-3'>
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>password :</FieldLabel>
                <Input
                  type='password'
                  className='bg-white'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter password....."
                  autoComplete="on"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

        </div>
        <div className='mt-3'>
          <Controller
            name="repassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>repassword :</FieldLabel>
                <Input
                  className='bg-white'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter repassword....."
                  autoComplete="on"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

        </div>
        <div className='mt-3'>
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>phone :</FieldLabel>
                <Input
                  className='bg-white'
                  {...field}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  placeholder="Enter phone....."
                  autoComplete="on"
                />

                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

        </div>
        <Button className='w-full my-4 bg-green-500' type='submit'>submit</Button>
      </form>




    </div>


  </>
}
