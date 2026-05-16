"use client";

import { useState } from "react";
import { Button } from "@/components/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  goal: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  goal?: string;
}

const initialData: FormData = {
  name: "",
  email: "",
  phone: "",
  goal: "",
};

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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      nextErrors.email = "Podaj poprawny adres e-mail.";
    }

    const phoneRegex = /^[+]?[(]?[0-9\s-]{7,20}$/;
    if (!phoneRegex.test(formData.phone)) {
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
      className="space-y-4"
      aria-label="Formularz kontaktowy"
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-200"
        >
          Imię i nazwisko
        </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange("name")}
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-[0.9375rem] text-stone-900 outline-none ring-orange-200/60 transition focus:border-orange-400/70 focus:ring-2 sm:px-4 sm:py-3 sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-orange-500/50 dark:focus:ring-orange-900/40"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-1 text-xs text-rose-600">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-200"
          >
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange("email")}
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-[0.9375rem] text-stone-900 outline-none ring-orange-200/60 transition focus:border-orange-400/70 focus:ring-2 sm:px-4 sm:py-3 sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-orange-500/50 dark:focus:ring-orange-900/40"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-xs text-rose-600">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-200"
          >
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange("phone")}
            className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-[0.9375rem] text-stone-900 outline-none ring-orange-200/60 transition focus:border-orange-400/70 focus:ring-2 sm:px-4 sm:py-3 sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-orange-500/50 dark:focus:ring-orange-900/40"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1 text-xs text-rose-600">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="goal"
          className="mb-1 block text-sm font-medium text-stone-700 dark:text-stone-200"
        >
          Twój cel
        </label>
        <textarea
          id="goal"
          name="goal"
          rows={5}
          value={formData.goal}
          onChange={handleChange("goal")}
          className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-[0.9375rem] text-stone-900 outline-none ring-orange-200/60 transition focus:border-orange-400/70 focus:ring-2 sm:px-4 sm:py-3 sm:text-sm dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-orange-500/50 dark:focus:ring-orange-900/40"
          placeholder="Np. chcę zredukować 8 kg i poprawić kondycję"
          aria-invalid={Boolean(errors.goal)}
          aria-describedby={errors.goal ? "goal-error" : undefined}
        />
        {errors.goal ? (
          <p id="goal-error" className="mt-1 text-xs text-rose-600">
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
        {isSubmitting ? "Wysyłanie..." : "Wyślij wiadomość"}
      </Button>

      {status === "success" ? (
        <p className="rounded-lg border border-orange-200/90 bg-orange-50/90 px-4 py-3 text-sm text-orange-950 dark:border-orange-500/35 dark:bg-orange-500/10 dark:text-orange-100">
          Dziękuję! Wiadomość została wysłana. Odezwę się w ciągu 24 godzin.
        </p>
      ) : null}

      {status === "error" ? (
        <p className="rounded-lg border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200">
          Coś poszło nie tak. Spróbuj ponownie za chwilę.
        </p>
      ) : null}
    </form>
  );
}
