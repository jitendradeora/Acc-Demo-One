import { Icon } from './icons';

/** Yellow "content still needs migrating" note, kept from the concept build. */
export function Migrate({ children, source }: { children: string; source?: string }) {
  return (
    <div className="migrate" role="note">
      <Icon name="alert" />
      <div>
        <strong>بحاجة إلى ترحيل المحتوى:</strong> {children}
        {source && (
          <>
            {' '}
            <a href={source} target="_blank" rel="noopener">
              المصدر على الموقع الحالي
            </a>
          </>
        )}
      </div>
    </div>
  );
}
