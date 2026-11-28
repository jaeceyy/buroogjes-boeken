import { useId, type ComponentPropsWithoutRef } from "react";
import { CircleExclamationPoint } from "lucide-react";

type TextInputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  label?: string;
  helper?: string;
  error?: string;
  id?: string;
};

export default function DefaultInput({
  label,
  helper,
  error,
  id,
  ...inputProps
}: TextInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || helper;

  return (
    <div className="grid gap-2">
      <label
        htmlFor={inputId}
        className="font-mono text-sm uppercase tracking-[0.12em] text-ink"
      >
        {label}
      </label>

      <input
        {...inputProps}
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={message ? messageId : undefined}
        className={[
          "w-full min-w-0 rounded-xl border-2 px-4 py-3 text-base text-ink outline-none sm:text-base",
          "focus-visible:border-cobalt focus-visible:shadow-hard-sm",
          error
            ? "border-coral bg-coral-soft"
            : "border-ink bg-white",
          inputProps.className,
        ]
          .filter(Boolean)
          .join(" ")}
      />

      {message && (
        <p
        id={messageId}
        className={`flex items-center gap-1 text-sm ${
            error ? "text-coral" : "text-ink-soft"
        }`}
        >
        {error && <CircleExclamationPoint size={20} strokeWidth={2.25} aria-hidden="true"/>}
        {message}
        </p>
      )}
    </div>
  );
}