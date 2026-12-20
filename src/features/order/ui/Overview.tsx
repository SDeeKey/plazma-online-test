import clsx from 'clsx';
import { Icon } from '../../../shared/ui/Icon';
import type { Order } from '../model/order';
import { stageOrder, stages, type StageType } from '../model/orderStages';
import s from './Overview.module.scss';

export const InvoiceLink = ({ invoice }: { invoice: NonNullable<Order['invoice']> }) => (
    <a
        className={s['primary']}
        href={invoice.url}
        download={invoice.filename}
    >
        <Icon name={'download'}/>
        Скачать счёт
        <span>PDF</span>
    </a>
);


const Steps = ({ stage }: { stage: StageType }) => (
    <ol
        className={s['steps']}
        aria-label={'Этапы обработки'}
    >
        {
            stageOrder.map((key, index) => {
                const done = stage === stages.completed.value || index < stageOrder.indexOf(stage);
                const current = stage === key;
                return (
                    <li
                        key={key}
                        className={clsx(
                            done && s['done'],
                            !done && current && s['now']
                        )}
                        aria-current={current ? 'step' : undefined}>
                        <span>
                            { done && <Icon name={'tick'}/> }
                        </span>
                        { stages[key].stepLabel }
                    </li>
                );
            })
        }
    </ol>
);

const Bill = ({ order }: { order: Order }) => {
    const { invoice, ratio, stage, count } = order;

    return (
        <div
            className={clsx(
                s['bill'],
                s['card']
            )}
        >
            <div>
                <h2>Сумма счёта</h2>
                <span
                    className={clsx(
                        s['pill'],
                        s['payment']
                    )}
                >
                    {invoice?.payment ?? 'Не выставлен'}</span>
            </div>
            <strong className={s['amount']}>
                { invoice?.amount ?? 'Уточняется' }
            </strong>
            <p>
                {
                    !invoice
                        ? 'Счёт появится, когда поставщики подтвердят цены.'
                        : stage === stages.completed.value
                            ? `Сумма за ${count} согласованных позиций. Десятая в этот счёт не входит.`
                            : `За ${ratio} позиций. После подбора последнего товара сумма может измениться.`
                }
            </p>
            { invoice && <InvoiceLink invoice={invoice}/> }
        </div>
    );
}

interface OverviewProps {
    order: Order;
    onApprove: () => void;
}

export const Overview = ({ order, onApprove }: OverviewProps) => {
    const { stage, count, ratio } = order;
    const current = stages[stage];

    return (
        <section
            className={s['overview']}
            aria-label={'Состояние заявки'}
            aria-live={'polite'}
        >
            <div
                className={clsx(
                    s['progress'],
                    s['card']
                )}
            >
                <div className={s['intro']}>
                    <div>
                        <h2>{ current.cardHeading }</h2>
                        <p>
                            {
                                stage === stages.matching.value &&
                                <b>Подобрано {ratio} позиций.</b>
                            }
                            {
                                stage === stages.completed.value &&
                                <b>Вы подтвердили {count} позиций.</b>
                            }
                            { current.cardDescription }
                        </p>
                        {
                            stage === stages.review.value &&
                                <button
                                    className={clsx(
                                        s['primary'],
                                        s['approve']
                                    )}
                                    onClick={onApprove}
                                >
                                    Подтвердить {count} позиций
                                </button>
                        }
                    </div>
                    <img
                        src={'./box.webp'}
                        alt={''}
                        width={'640'}
                        height={'427'}
                    />
                </div>
                <Steps stage={stage}/>
            </div>
            <Bill order={order}/>
        </section>
    );
}
