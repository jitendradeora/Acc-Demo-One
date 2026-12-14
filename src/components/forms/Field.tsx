'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { FieldSpec } from '@/content/types';
import { Icon } from '../icons';
import { useFieldError } from './ValidatedForm';

type Props = FieldSpec & { full?: boolean };

const FULL_WIDTH = new Set(['textarea', 'file', 'cards', 'radio']);

function Req({ show }: { show: boolean }) {
  return show ? <span className="req" aria-hidden="true">*</span> : null;
}

function Err({ text }: { text: string }) {
  return <span className="err" role="alert">{text}</span>;
}

/** One form control with label, required marker and inline Arabic error. */
export function Field(props: Props) {
  const { label, name, required, type } = props;
  const id = useId();
  const error = useFieldError(name);
  const invalid = error ? true : undefined;
  const full = props.full || FULL_WIDTH.has(type);
  const cls = `field${full ? ' full' : ''}${error ? ' has-error' : ''}`;

  switch (props.type) {
    case 'checkbox':
      return (
        <div className={`field full${error ? ' has-error' : ''}`}>
          <label className="check">
            <input type="checkbox" name={name} required={required} aria-invalid={invalid} />
            <span>{label}<Req show={required} /></span>
          </label>
          <Err text={error} />
        </div>
      );

    case 'file':
      return <FileField {...props} id={id} cls={cls} error={error} />;

    case 'radio':
    case 'cards':
      return (
        <div className={cls} role="radiogroup" aria-labelledby={`${id}-l`}>
          <span className="label" id={`${id}-l`}>{label}<Req show={required} /></span>
          <div className="choice-row">
            {props.type === 'cards'
              ? props.options.map((o, i) => (
                  <label key={o.title} className="choice choice--card">
                    <input type="radio" name={name} value={o.title} required={required && i === 0} aria-invalid={invalid} />
                    <span><strong>{o.title}</strong><small>{o.note}</small></span>
                  </label>
                ))
              : props.options.map((o, i) => (
                  <label key={o} className="choice">
                    <input type="radio" name={name} value={o} required={required && i === 0} aria-invalid={invalid} />
                    <span>{o}</span>
                  </label>
                ))}
          </div>
          <Err text={error} />
        </div>
      );

    case 'textarea':
      return (
        <div className={cls}>
          <label htmlFor={id}>{label}<Req show={required} /></label>
          <textarea id={id} name={name} required={required} aria-invalid={invalid} />
          <Err text={error} />
        </div>
      );

    case 'select':
      return (
        <div className={cls}>
          <label htmlFor={id}>{label}<Req show={required} /></label>
          <select id={id} name={name} required={required} aria-invalid={invalid} defaultValue="">
            {props.options.map((o, i) => (
              <option key={o} value={i === 0 ? '' : o}>{o}</option>
            ))}
          </select>
          <Err text={error} />
        </div>
      );

    default: {
      const extra =
        type === 'tel'
          ? { dir: 'ltr', inputMode: 'tel' as const, autoComplete: 'tel' }
          : type === 'email'
            ? { dir: 'ltr', autoComplete: 'email' }
            : type === 'number'
              ? { min: 0 }
              : {};
      return (
        <div className={cls}>
          <label htmlFor={id}>{label}<Req show={required} /></label>
          <input className="input" id={id} type={type} name={name} required={required} aria-invalid={invalid} {...extra} />
          <Err text={error} />
        </div>
      );
    }
  }
}

/** Drop zone that shows the chosen file name and highlights on drag-over. */
function FileField({
  label, name, required, hint, id, cls, error,
}: Extract<FieldSpec, { type: 'file' }> & { id: string; cls: string; error: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('');
  const [over, setOver] = useState(false);

  // Clear the file name when the parent form is reset.
  useEffect(() => {
    const form = input.current?.form;
    if (!form) return;
    const onReset = () => setFileName('');
    form.addEventListener('reset', onReset);
    return () => form.removeEventListener('reset', onReset);
  }, []);

  return (
    <div className={cls}>
      <span className="label" id={`${id}-l`}>{label}<Req show={required} /></span>
      <label
        className={`drop${over ? ' is-over' : ''}`}
        onDragEnter={() => setOver(true)}
        onDragOver={() => setOver(true)}
        onDragLeave={() => setOver(false)}
        onDrop={() => setOver(false)}
      >
        <input
          ref={input}
          type="file"
          name={name}
          aria-labelledby={`${id}-l`}
          required={required}
          aria-invalid={error ? true : undefined}
          accept=".pdf,.jpg,.jpeg,.png,.webp"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? '')}
        />
        <Icon name="upload" />
        <span>انقر لاختيار ملف</span>
        <span className="hint">{hint}</span>
        <span className="fname">{fileName}</span>
      </label>
      <Err text={error} />
    </div>
  );
}
