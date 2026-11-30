import type { FieldParts } from '@formdef/core'
import { cn } from 'cn'
import { CalendarIcon } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import type { Calendar } from '@/components/ui/calendar'
import { InputGroup } from '@/components/ui/input-group'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

export type CalendarAttrs = Pick<
  ComponentProps<typeof Calendar>,
  | 'captionLayout'
  | 'showOutsideDays'
  | 'fixedWeeks'
  | 'weekStartsOn'
  | 'startMonth'
  | 'endMonth'
  | 'locale'
> & {
  disabled?: boolean | undefined
  required?: boolean | undefined
  min?: string | undefined
  max?: string | undefined
}

export type CalendarTriggerVariant = 'outline' | 'input'

const VALUE_SUFFIX = '-value'

const INPUT_TRIGGER =
  'h-full flex-1 justify-start rounded-none border-0 bg-transparent px-2.5 text-base font-normal shadow-none ring-0 hover:bg-transparent focus-visible:ring-0 active:not-aria-[haspopup]:translate-y-0 aria-expanded:bg-transparent aria-invalid:ring-0 md:text-sm dark:bg-transparent dark:hover:bg-transparent'

type CalendarPopoverProps = {
  control: FieldParts['control']
  labelId: string | undefined
  text: string | undefined
  placeholder: string
  variant?: CalendarTriggerVariant | undefined
  disabled?: boolean | undefined
  required?: boolean | undefined
  isOpen?: boolean | undefined
  onOpenChange?: ((isOpen: boolean) => void) | undefined
  className?: string | undefined
  children: ReactNode
}

export const CalendarPopover = ({
  control,
  labelId,
  text,
  placeholder,
  variant = 'outline',
  disabled,
  required,
  isOpen,
  onOpenChange,
  className,
  children,
}: CalendarPopoverProps) => {
  const { name: _carriedByTheForm, ...trigger } = control
  const valueId = `${trigger.id}${VALUE_SUFFIX}`
  const isInput = variant === 'input'
  const popoverTrigger = (
    <PopoverTrigger
      {...(isInput ? { 'data-slot': 'input-group-control' } : {})}
      render={
        <Button
          {...trigger}
          disabled={disabled}
          aria-required={required}
          aria-labelledby={labelId === undefined ? undefined : `${labelId} ${valueId}`}
          variant={isInput ? 'ghost' : 'outline'}
          className={isInput ? INPUT_TRIGGER : cn('justify-start px-2.5 font-normal', className)}
        />
      }
    >
      <CalendarIcon data-icon="inline-start" />
      {text === undefined ? (
        <span id={valueId} className="text-muted-foreground">
          {placeholder}
        </span>
      ) : (
        <span id={valueId}>{text}</span>
      )}
    </PopoverTrigger>
  )

  return (
    <div data-slot="calendar-popover" className="contents *:w-full">
      <Popover
        {...(isOpen === undefined ? {} : { open: isOpen })}
        {...(onOpenChange === undefined ? {} : { onOpenChange })}
      >
        {isInput ? <InputGroup className={className}>{popoverTrigger}</InputGroup> : popoverTrigger}
        <PopoverContent className="w-auto p-0" align="start" aria-labelledby={trigger.id}>
          {children}
        </PopoverContent>
      </Popover>
    </div>
  )
}
