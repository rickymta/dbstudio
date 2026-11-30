import { Check, ChevronDown } from 'lucide-react';
import { Popover } from 'radix-ui';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/Input';

interface FilterColumnPickerProps {
  columns: string[];
  value: string;
  onValueChange: (column: string) => void;
}

export function FilterColumnPicker({ columns, value, onValueChange }: FilterColumnPickerProps) {
  const { t } = useTranslation('data');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const matches = columns.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase()));
  const select = (name: string) => {
    onValueChange(name);
    setOpen(false);
  };

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setQuery('');
      }}
    >
      <Popover.Trigger
        aria-label={t('filter.column')}
        disabled={columns.length === 0}
        className="control flex h-8 w-full items-center justify-between gap-2 rounded-md border border-border bg-surface px-2 text-xs disabled:opacity-50"
      >
        <span className="truncate">{value || t('filter.noColumns')}</span>
        <ChevronDown size={14} className="shrink-0 text-muted-foreground" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          aria-label={t('filter.column')}
          align="start"
          sideOffset={4}
          className="z-50 flex max-h-[min(18rem,var(--radix-popover-content-available-height))] w-64 max-w-[var(--radix-popover-content-available-width)] flex-col gap-1 rounded-md border border-border bg-surface p-1 text-foreground shadow-lg"
        >
          <Input
            aria-label={t('filter.searchColumns')}
            placeholder={t('filter.searchColumns')}
            value={query}
            className="shrink-0"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.nativeEvent.isComposing && matches[0]) {
                event.preventDefault();
                select(matches[0]);
              }
            }}
          />
          <div className="min-h-0 overflow-y-auto">
            {matches.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={name === value}
                onClick={() => select(name)}
                className="flex min-h-7 w-full items-center gap-1 rounded px-1 text-left text-xs hover:bg-surface-muted focus-visible:bg-surface-muted"
              >
                <span className="flex w-4 shrink-0 justify-center">
                  {name === value && <Check size={12} />}
                </span>
                <span className="wrap-anywhere">{name}</span>
              </button>
            ))}
            {matches.length === 0 && (
              <p role="status" className="px-2 py-1 text-xs text-muted-foreground">
                {t('filter.noMatchingColumns')}
              </p>
            )}
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
