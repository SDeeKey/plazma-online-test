import { ReactNode, Ref } from 'react';
import { Icon } from './Icon';
import s from './Dialog.module.scss';

import type { MouseEvent } from 'react'

interface DialogProps {
    title: string;
    ref: Ref<HTMLDialogElement>;
    children: ReactNode;
}

export const Dialog = ({ title, ref, children }: DialogProps) => {
    const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
        const dialog = e.currentTarget
        if (e.target !== dialog) return

        const { left, right, top, bottom } = dialog.getBoundingClientRect()
        const { clientX: x, clientY: y } = e
        const isOutside = x < left || x > right || y < top || y > bottom

        if (isOutside) dialog.close()
    }

    return (
        <dialog
            className={s['dialog']}
            ref={ref}
            aria-label={title}
            onClick={handleBackdropClick}
        >
            <button
                className={s['closeButton']}
                aria-label={'Закрыть'}
                onClick={e => e.currentTarget.closest('dialog')?.close()}
            >
                <Icon name={'close'}/>
            </button>
            <h2>{title}</h2>
            {children}
        </dialog>
    )
};
