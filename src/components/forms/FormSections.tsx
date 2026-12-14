import type { FormSection } from '@/content/types';
import { Field } from './Field';

export function FormSections({ sections }: { sections: FormSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <fieldset className="fieldset" key={s.title}>
          <legend>{s.title}</legend>
          <div className="form-grid">
            {s.fields.map((f) => <Field key={f.name} {...f} />)}
          </div>
        </fieldset>
      ))}
    </>
  );
}
