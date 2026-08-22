"use client";

import { useState } from "react";
import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { Button } from "@/components/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  goal: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialData: FormData = {
  name: "",
  email: "",
  phone: "",
  goal: "",
};

/* Field names and order are unchanged, so the mock endpoint and any tracking still line up. */
const fields = [
  { id: "name", label: "Imię i nazwisko", type: "text", autoComplete: "name" },
  { id: "email", label: "E-mail", type: "email", autoComplete: "email" },
  { id: "phone", label: "Telefon", type: "tel", autoComplete: "tel" },
] as const;

/* Labels sit above inputs, helper below, errors below that. Contrast is fg / fg-muted, never lighter. */
const inputClasses =
  "w-full border border-hairline-strong bg-ink px-4 py-3 text-[0.9375rem] text-fg outline-none transition-colors duration-200 placeholder:text-fg-muted focus:border-accent-text motion-reduce:transition-none aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Podaj imię i nazwisko (min. 2 znaki).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Podaj poprawny adres e-mail.";
    }

    if (!/^[+]?[(]?[0-9\s-]{7,20}$/.test(formData.phone)) {
      nextErrors.phone = "Podaj poprawny numer telefonu.";
    }

    if (!formData.goal.trim() || formData.goal.trim().length < 10) {
      nextErrors.goal = "Opisz swój cel (min. 10 znaków).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange =
    (field: keyof FormData) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
      setStatus("idle");
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFormData(initialData);
      setErrors({});
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="space-y-7"
      aria-label="Formularz kontaktowy"
    >
      {fields.map((field) => (
        <div key={field.id} className="grid gap-2">
          <label
            htmlFor={field.id}
            className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg"
          >
            {field.label}
          </label>
          <input
            id={field.id}
            name={field.id}
            type={field.type}
            autoComplete={field.autoComplete}
            value={formData[field.id]}
            onChange={handleChange(field.id)}
            className={inputClasses}
            aria-invalid={Boolean(errors[field.id])}
            aria-describedby={errors[field.id] ? `${field.id}-error` : undefined}
          />
          {errors[field.id] ? (
            <p
              id={`${field.id}-error`}
              className="text-sm text-red-600 dark:text-red-400"
            >
              {errors[field.id]}
            </p>
          ) : null}
        </div>
      ))}

      <div className="grid gap-2">
        <label
          htmlFor="goal"
          className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg"
        >
          Twój cel
        </label>
        <p id="goal-help" className="text-sm text-fg-muted">
          Im konkretniej opiszesz cel, tym trafniejszy plan przygotuję.
        </p>
        <textarea
          id="goal"
          name="goal"
          rows={5}
          value={formData.goal}
          onChange={handleChange("goal")}
          className={inputClasses}
          placeholder="Np. chcę zredukować 8 kg i poprawić kondycję"
          aria-invalid={Boolean(errors.goal)}
          aria-describedby={
            errors.goal ? "goal-help goal-error" : "goal-help"
          }
        />
        {errors.goal ? (
          <p id="goal-error" className="text-sm text-red-600 dark:text-red-400">
            {errors.goal}
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        variant="primary"
        className="w-full sm:w-auto"
      >
        {isSubmitting ? "Wysyłanie" : "Wyślij wiadomość"}
      </Button>

      <div aria-live="polite">
        {status === "success" ? (
          <p className="flex items-start gap-3 border border-accent-text/40 bg-accent/10 px-4 py-3 text-sm text-fg">
            <CheckCircleIcon
              size={18}
              weight="light"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-accent-text"
            />
            Dziękuję. Wiadomość została wysłana, odezwę się w ciągu 24 godzin.
          </p>
        ) : null}

        {status === "error" ? (
          <p className="flex items-start gap-3 border border-red-500/50 px-4 py-3 text-sm text-fg">
            <WarningCircleIcon
              size={18}
              weight="light"
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
            />
            Coś poszło nie tak. Spróbuj ponownie za chwilę.
          </p>
        ) : null}
      </div>
    </form>
  );
}
