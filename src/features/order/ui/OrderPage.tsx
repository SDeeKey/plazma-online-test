import clsx from 'clsx';
import { useRef, useState } from 'react';
import { BuyerDetails } from './BuyerDetails';
import { Dialog } from '../../../shared/ui/Dialog';
import { InvoiceLink, Overview } from './Overview';
import { OrderFooter } from './OrderFooter';
import { OrderHeader } from './OrderHeader';
import { OrderHeading } from './OrderHeading';
import { Products } from './Products';
import { getOrder } from '../model/order';
import { stages, type StageType } from '../model/orderStages';
import data from '../data/order.json';
import s from './OrderPage.module.scss';

export const OrderPage = () => {
    const [stage, setStage] = useState<StageType>(stages.matching.value);
    const buyer = useRef<HTMLDialogElement>(null);
    const orders = useRef<HTMLDialogElement>(null);
    const documents = useRef<HTMLDialogElement>(null);
    const order = getOrder(data, stage);
    const { payer, invoice } = order;
    const openBuyer = () => buyer.current?.showModal();

    return (
        <>
            <OrderHeader
                buyerName={payer.name}
                onOpenBuyer={openBuyer}
                onOpenDocuments={() => documents.current?.showModal()}
                onOpenOrders={() => orders.current?.showModal()}
            />
            <main className={s['wrap']}>
                <OrderHeading order={order} onChange={setStage}/>
                <Overview order={order} onApprove={() => setStage(stages.completed.value)}/>
                <Products key={stage} order={order}/>
                <OrderFooter onOpenBuyer={openBuyer}/>
            </main>
            <Dialog
                ref={buyer}
                title={'Покупатель и плательщик'}
            >
                <BuyerDetails payer={payer}/>
            </Dialog>
            <Dialog
                ref={documents}
                title={'Документы'}
            >
                {
                    invoice
                        ? (
                            <div className={s['documentInvoice']}>
                                <strong>Счёт № {invoice.number}</strong>
                                <p>Учебный счёт. Не предназначен для оплаты.</p>
                                <InvoiceLink invoice={invoice}/>
                            </div>
                        ) : (
                            <p>Счёт появится после подбора товаров.</p>
                        )
                }
            </Dialog>
            <Dialog ref={orders} title={'Мои заявки'}>
                <button
                    className={clsx(
                        s['outline'],
                        s['currentOrder']
                    )}
                    onClick={() => {
                        orders.current?.close();
                        window.scrollTo(0, 0);
                    }}
                >
                    Заявка № {order.number} · {stages[stage].badgeText}
                </button>
            </Dialog>
        </>
    );
}
