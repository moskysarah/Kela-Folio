import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { cx } from '../lib/utils';

export function Modal({ open, onClose, title, children, wide }) {
  const { L } = useLang();
  return (
    <Dialog.Root open={open} onOpenChange={(e) => !e && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
        <Dialog.Content
          aria-describedby={undefined}
          className={cx(
            'pop card fixed inset-x-4 top-1/2 z-50 mx-auto max-h-[90dvh] -translate-y-1/2 overflow-y-auto p-6 sm:p-8',
            wide ? 'max-w-3xl' : 'max-w-lg',
          )}
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <Dialog.Title className="text-2xl">{title}</Dialog.Title>
            <Dialog.Close
              aria-label={L('Fermer', 'Close')}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-soft"
            >
              <X size={18} />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
