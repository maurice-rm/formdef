type SubmitAsyncProps = { formApi: { state: { isSubmitting: boolean } } }

type SubmitAsync = (props: SubmitAsyncProps) => unknown

// A Standard Schema may be callable, as ArkType's are; TanStack tells it apart by `~standard`.
const isSubmitAsync = (value: unknown): value is SubmitAsync =>
  typeof value === 'function' && !('~standard' in value)

/**
 * The form options of a stepped form, whose `onSubmitAsync` function runs only on the form's own
 * submit: a step's "next" submits the step's form group, which TanStack lets run the form's submit
 * validators too. A schema in that slot keeps checking every step.
 */
export function deferSubmitAsyncToFormSubmit(
  formOptions: Record<string, unknown>,
): Record<string, unknown> {
  const validators = formOptions.validators as Record<string, unknown>
  const { onSubmitAsync } = validators
  if (!isSubmitAsync(onSubmitAsync)) {
    return formOptions
  }

  return {
    ...formOptions,
    validators: {
      ...validators,
      onSubmitAsync: (props: SubmitAsyncProps) =>
        props.formApi.state.isSubmitting ? onSubmitAsync(props) : undefined,
    },
  }
}
