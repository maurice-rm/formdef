import type { ReactNode } from 'react'

/** What the message for the whole form receives. */
export type FormErrorProps = {
  /** The message `onSubmitAsync` returned for the whole form, such as a failure of the server. */
  message: string
}

/** The message for the whole form, when the project passes no component of its own. */
export function FormError({ message }: FormErrorProps): ReactNode {
  return <p role="alert">{message}</p>
}
