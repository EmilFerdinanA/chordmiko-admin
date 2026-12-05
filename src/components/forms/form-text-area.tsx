import { useController, useFormContext } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";
import { useId } from "react";

interface IProps {
  form?: string;
  name: string;
  label: string;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

const FormTextArea = ({
  form,
  name,
  label,
  placeholder,
  className,
  inputClassName,
}: IProps) => {
  const inputId = useId();
  const { control } = useFormContext();

  const { field, fieldState } = useController({ name, control });

  return (
    <Field data-invalid={fieldState.invalid} className={className}>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <Textarea
        {...field}
        id={inputId}
        form={form}
        aria-invalid={fieldState.invalid}
        placeholder={placeholder}
        className={inputClassName}
      />

      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  );
};

export default FormTextArea;
