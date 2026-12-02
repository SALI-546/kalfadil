import { useEffect, useRef } from 'react'
import { Button } from './Button'
import { Icon } from './Icon'
import { Picture } from './Picture'

export type ModalContent = { title: string; body?: string; image?: string; onConfirm?: () => void; confirmLabel?: string }

export function Modal({ modal, close }: { modal: ModalContent | null; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (modal) dialog.current?.showModal()
    else dialog.current?.close()
  }, [modal])

  return (
    <dialog
      ref={dialog}
      onCancel={close}
      onClose={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
      aria-labelledby="dialog-title"
      className="m-auto max-h-dialog w-dialog max-w-xl overflow-auto rounded-2xl bg-white p-6 text-navy shadow-xl backdrop:bg-navy/50"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 id="dialog-title" className="font-display text-card font-bold">
          {modal?.title}
        </h2>
        <button autoFocus aria-label="Fermer" onClick={close} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-mist">
          <Icon name="close" />
        </button>
      </div>
      {modal?.body && <p className="mb-6 text-muted">{modal.body}</p>}
      {modal?.image && <Picture file={modal.image} alt={modal.title} className="max-h-image w-full" />}
      {modal?.onConfirm && <Button onClick={modal.onConfirm}>{modal.confirmLabel}</Button>}
    </dialog>
  )
}
