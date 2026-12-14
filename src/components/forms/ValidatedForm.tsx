'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import { Icon } from '../icons';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface FormState {
  errors: Record<string, string>;
}

const FormContext = createContext<FormState>({ errors: {} });

/** Error message for one field, '' when it is valid. */
export const useFieldError = (name: string) => useContext(FormContext).errors[name] ?? '';

/** Arabic validation messages driven by the browser's Constraint Validation API. */
function messageFor(el: Control): string {
  if (el.checkValidity()) return '';
  const v = el.validity;
  if (v.valueMissing) {
    if (el.type === 'checkbox') return 'يرجى الموافقة للمتابعة.';
    if (el.type === 'file') return 'يرجى إرفاق الملف.';
    return 'هذا الحقل مطلوب.';
  }
  if (v.typeMismatch && el.type === 'email') return 'يرجى إدخال بريد إلكتروني صحيح.';
  if (v.rangeUnderflow) return 'يرجى إدخال قيمة صحيحة.';
  return 'يرجى التحقق من هذا الحقل.';
}

const controls = (form: HTMLFormElement) =>
  Array.from(form.elements).filter(
    (el): el is Control =>
      (el instanceof HTMLInputElement || el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) &&
      !!el.name,
  );

interface Props {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
}

/**
 * Concept form: validates on submit (then live, per field, once a field has errored),
 * focuses the first invalid control, and shows a success panel. Nothing is sent.
 */
export function ValidatedForm({ children, className = '', ...rest }: Props) {
  const ref = useRef<HTMLFormElement>(null);
  const success = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) success.current?.focus();
  }, [done]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    let firstBad: Control | null = null;
    for (const el of controls(e.currentTarget)) {
      const msg = messageFor(el);
      if (msg && !next[el.name]) next[el.name] = msg;
      if (msg && !firstBad) firstBad = el;
    }
    setErrors(next);
    if (firstBad) firstBad.focus();
    else setDone(true);
  };

  // Once a field shows an error, re-check it as the user corrects it.
  const recheck = useCallback((e: FormEvent<HTMLFormElement>) => {
    const el = e.target as Control;
    if (!el.name) return;
    setErrors((prev) => {
      if (!(el.name in prev)) return prev;
      const msg = messageFor(el);
      const next = { ...prev };
      if (msg) next[el.name] = msg;
      else delete next[el.name];
      return next;
    });
  }, []);

  const reset = () => {
    ref.current?.reset();
    setErrors({});
    setDone(false);
  };

  return (
    <FormContext.Provider value={{ errors }}>
      <form
        ref={ref}
        noValidate
        className={`${className}${done ? ' is-done' : ''}`.trim() || undefined}
        onSubmit={onSubmit}
        onInput={recheck}
        onChange={recheck}
        {...rest}
      >
        {children}
        <div className="form-success" tabIndex={-1} role="status" ref={success}>
          <Icon name="check" />
          <strong>تم استلام طلبك</strong>
          <p>
            هذه نسخة تجريبية من التصميم المقترح، ولم يتم إرسال أي بيانات. عند ربط النموذج بنظام النادي سيُرسل الطلب إلى
            الإدارة.
          </p>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>
            تعبئة نموذج جديد
          </button>
        </div>
      </form>
    </FormContext.Provider>
  );
}
