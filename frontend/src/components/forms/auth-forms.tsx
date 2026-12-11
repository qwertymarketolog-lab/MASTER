"use client";

import { useState } from "react";

// Демо-форма регистрации: валидация обязательательна, но сервера нет.
// Форма НЕ имитирует создание учётной записи и НЕ изображает отправку
// писем (ТЗ, дефект 13). Без таймеров и гонок состояния.

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  consent?: string;
}

export function RegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(formData: FormData): FormErrors {
    const next: FormErrors = {};
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const consent = formData.get("consent");

    if (name.length < 2) next.name = "Укажите имя (минимум 2 символа).";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      next.email = "Укажите корректный адрес электронной почты.";
    }
    if (password.length < 8) next.password = "Пароль: минимум 8 символов.";
    if (consent !== "on") next.consent = "Требуется согласие с демо-условиями.";
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700">
          Имя (вымышленное)
        </label>
        <input
          id="reg-name"
          name="name"
          type="text"
          required
          aria-describedby={errors.name ? "reg-name-error" : undefined}
          aria-invalid={Boolean(errors.name)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.name && (
          <p id="reg-name-error" className="mt-1 text-xs text-rose-700">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700">
          Электронная почта (не сохраняется)
        </label>
        <input
          id="reg-email"
          name="email"
          type="email"
          required
          aria-describedby={errors.email ? "reg-email-error" : undefined}
          aria-invalid={Boolean(errors.email)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.email && (
          <p id="reg-email-error" className="mt-1 text-xs text-rose-700">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-slate-700">
          Пароль (демо-проверка длины)
        </label>
        <input
          id="reg-password"
          name="password"
          type="password"
          required
          minLength={8}
          aria-describedby={errors.password ? "reg-password-error" : undefined}
          aria-invalid={Boolean(errors.password)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {errors.password && (
          <p id="reg-password-error" className="mt-1 text-xs text-rose-700">
            {errors.password}
          </p>
        )}
      </div>

      <div>
        <label className="flex items-start gap-2 text-sm text-slate-700">
          <input type="checkbox" name="consent" className="mt-1" />
          <span>
            Согласен(на), что это демонстрационная форма: данные не отправляются
            и не сохраняются.
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1 text-xs text-rose-700">{errors.consent}</p>
        )}
      </div>

      <button
        type="submit"
        className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
      >
        Отправить (демо)
      </button>

      <div aria-live="polite">
        {submitted && (
          <p className="rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            Форма заполнена корректно, но учётная запись НЕ создана: сервер
            недоступен на демо-этапе. Письма не отправлялись.
          </p>
        )}
      </div>
    </form>
  );
}

export function RecoveryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Укажите корректный адрес электронной почты.");
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="rec-email" className="block text-sm font-medium text-slate-700">
          Электронная почта
        </label>
        <input
          id="rec-email"
          name="email"
          type="email"
          required
          aria-describedby={error ? "rec-email-error" : undefined}
          aria-invalid={Boolean(error)}
          className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
        />
        {error && (
          <p id="rec-email-error" className="mt-1 text-xs text-rose-700">
            {error}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
      >
        Запросить восстановление (демо)
      </button>

      <div aria-live="polite">
        {submitted && (
          <p className="rounded border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
            Письмо НЕ отправлялось: функция восстановления не реализована на
            демо-этапе, это только демонстрация формы.
          </p>
        )}
      </div>
    </form>
  );
}
