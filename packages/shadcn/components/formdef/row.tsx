'use client'

import type { RowProps } from '@formdef/core'
import { cn } from 'cn'
import { type ReactNode, useId } from 'react'

import { FieldDescription } from '@/components/ui/field'
import { hasDescription } from '@/lib/formdef/field-labels'

type RowFrameProps = RowProps & {
  className?: string | undefined
  description?: ReactNode
}

export const Row = ({ children, className, description }: RowFrameProps) => {
  const descriptionId = useId()
  const isDescribed = hasDescription(description)

  return (
    <div
      className="@container/field-row flex w-full flex-col gap-2"
      role={isDescribed ? 'group' : undefined}
      aria-describedby={isDescribed ? descriptionId : undefined}
    >
      <div
        data-slot="field-row"
        className={cn(
          'flex flex-col gap-4 @md/field-row:flex-row @md/field-row:*:flex-1',
          className,
        )}
      >
        {children}
      </div>
      {isDescribed && <FieldDescription id={descriptionId}>{description}</FieldDescription>}
    </div>
  )
}
