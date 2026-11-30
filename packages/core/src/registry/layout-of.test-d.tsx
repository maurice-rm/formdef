import { createFormHookContexts } from '@tanstack/react-form'
import type { ComponentType } from 'react'
import { describe, expectTypeOf, it } from 'vitest'
import { z } from 'zod'

import type { FormHandle } from '../config/form-handle'
import type { FieldOf } from '../widget/field-of'
import { createRegistry } from './create-registry'
import type { LayoutOf } from './layout-of'

const { fieldContext, formContext } = createFormHookContexts()

declare const TextField: ComponentType<FieldOf<string> & { label: string }>
declare const SubmitButton: ComponentType<{ label: string }>

const registry = createRegistry({
  fieldContext,
  formContext,
  widgets: { text: TextField },
  formComponents: { SubmitButton },
})

type Address = { street: string; zip: string }
type Customer = { name: string; billing: Address }

describe('LayoutOf', () => {
  it("arranges the keys of its value type and places the registry's form components", () => {
    const layout: LayoutOf<typeof registry, Customer> = [
      { section: 'Customer', layout: ['name', 'billing'] },
      { component: 'SubmitButton', props: { label: 'Save' } },
    ]
    expectTypeOf(layout).not.toBeAny()
  })

  it('names only keys of its own level', () => {
    // @ts-expect-error `zip` belongs to the address, one level down
    const layout: LayoutOf<typeof registry, Customer> = ['name', 'zip']
    expectTypeOf(layout).not.toBeAny()
  })

  it('reads the values of the whole form in a condition', () => {
    const layout: LayoutOf<typeof registry, Address, Customer> = [
      { row: ['street', 'zip'], visibleWhen: (values) => values.name !== '' },
    ]
    expectTypeOf(layout).not.toBeAny()
  })

  it('hands an inline entry the form handle of its form', () => {
    const layout: LayoutOf<typeof registry, Address, Customer> = [
      {
        render: (form) => {
          expectTypeOf(form).toEqualTypeOf<FormHandle<Customer, never>>()
          expectTypeOf(form.getFieldValue('billing.zip')).toEqualTypeOf<string>()
          form.handleSubmit()
          // @ts-expect-error a fragment does not know the submit meta of its form
          form.handleSubmit({ intent: 'save' })

          return null
        },
      },
    ]
    expectTypeOf(layout).not.toBeAny()
  })

  it('shares a section checked with satisfies between forms of different data types', () => {
    const contact = { name: z.string(), city: z.string() }
    const contactSection = {
      section: 'Customer',
      layout: [{ row: ['name', 'city'] }],
    } satisfies LayoutOf<typeof registry, { name: string; city: string }>[number]
    const contactFields = {
      name: { widget: 'text', props: { label: 'Name' } },
      city: { widget: 'text', props: { label: 'City' } },
    } as const

    const CreateForm = registry.createForm({
      schema: z.object({ ...contact, expiresOn: z.string() }),
      defaultValues: { name: '', city: '', expiresOn: '' },
      fields: { ...contactFields, expiresOn: { widget: 'text', props: { label: 'Expires on' } } },
      layout: [contactSection, 'expiresOn'],
    })
    const EditForm = registry.createForm({
      schema: z.object(contact),
      defaultValues: { name: '', city: '' },
      fields: contactFields,
      layout: [contactSection],
    })
    expectTypeOf(CreateForm).not.toBeAny()
    expectTypeOf(EditForm).not.toBeAny()
  })

  it('places only form components the registry holds', () => {
    // @ts-expect-error no form component is registered as `ResetButton`
    const layout: LayoutOf<typeof registry, Customer> = [{ component: 'ResetButton' }]
    expectTypeOf(layout).not.toBeAny()
  })
})
