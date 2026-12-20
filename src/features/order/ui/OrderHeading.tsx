import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '../../../shared/ui/Icon';
import type { Order } from '../model/order';
import { stageOrder, stages, type StageType } from '../model/orderStages';
import s from './OrderHeading.module.scss';

const CopyNumber = ({ number }: { number: string }) => {
    const [ message, setMessage ] = useState('');
    const timer = useRef<number>(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(number);
            setMessage('Номер заявки скопирован');
        } catch {
            setMessage('Скопируйте номер вручную: ' + number);
        }
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setMessage(''), 2200);
    }

    return (
        <>
            <button
                className={clsx(
                    s['icon'],
                    s['copyNumber']
                )}
                title={'Скопировать номер'}
                aria-label={'Скопировать номер заявки'}
                onClick={copy}
            >
                <Icon name={'copy'}/>
            </button>
            <div
                className={s['toast']}
                role={'status'}
            >
                {message}
            </div>
        </>
    );
}

interface OrderProps {
    order: Order;
    onChange: (stage: StageType) => void;
}

export const OrderHeading = ({ order, onChange }: OrderProps) => {
    const [ open, setOpen ] = useState(false);
    const demo = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;

        const closeOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && !demo.current?.contains(event.target)) setOpen(false);
        }

        document.addEventListener('pointerdown', closeOutside);
        return () => document.removeEventListener('pointerdown', closeOutside);
    }, [open]);

    const close = () => {
        setOpen(false);
        trigger.current?.focus();
    }

    return (
        <div className={s['heading']}>
            <div className={s['title']}>
                <h1>Заявка № {order.number}</h1>
                <CopyNumber number={order.number}/>
                <span
                    data-stage={order.stage}
                    className={s['pill']}
                >
                    {stages[order.stage].badgeText}
                </span>
            </div>
            <div
                className={s['demo']}
                ref={demo}
                onKeyDown={e => {
                    if (e.key === 'Escape') close();
                }}
                onBlur={e => {
                    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
                }}>
                <button
                    ref={trigger}
                    className={clsx(
                        s['outline'],
                        s['demoButton']
                    )}
                    aria-expanded={open}
                    aria-controls={'scenarios'}
                    onClick={() => setOpen(!open)}
                >
                    <Icon name={'sliders'}/>
                    <span>
                        Демо
                        <span className={s['wide']}>
                            -сценарий
                        </span>
                    </span>
                    <Icon
                        name={'down'}
                        className={s['chevron']}
                    />
                </button>
                <div
                    id={'scenarios'}
                    className={clsx(
                        s['card'],
                        s['scenarios']
                    )}
                    hidden={!open}
                >
                    <strong>Этап обработки</strong>
                    {
                        stageOrder.map(stage =>
                            <button
                                key={stage}
                                aria-pressed={stage === order.stage}
                                onClick={() => {
                                    onChange(stage);
                                    close();
                                }}
                            >
                                {stages[stage].stepLabel}
                            </button>,
                        )
                    }
                </div>
            </div>
        </div>
    );
}
