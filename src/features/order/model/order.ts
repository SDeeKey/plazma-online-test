import type source from '../data/order.json';
import { checkInvoice, money } from './invoice.js';
import { stages, type StageType } from './orderStages.js';
import { itemStatus, paymentStatus } from './statuses.js';

export type Payer = typeof source.payer;

export const getOrder = (data: typeof source, stage: StageType) => {
    const received = stage === stages.received.value;
    const items = received
        ? data.items.map(item => ({
            ...item,
            status: itemStatus.pending,
            supplierName: null,
            supplierSku: null,
            unitPriceKopecks: null,
            lineTotalKopecks: null,
            shippingEta: null,
        }))
        : data.items;

    const invoice = received
        ? null
        : {
            ...data.invoice,
            url: './materials/' + data.invoice.filename,
            amount: money(checkInvoice(data)),
            payment: data.paymentStatus === paymentStatus.unpaid ? 'Не оплачен' : 'Оплачен',
        };
    const count = received ? 0 : data.processedCount;

    return {
        stage,
        items,
        invoice,
        count,
        number: data.number,
        payer: data.payer,
        ratio: count + ' из ' + items.length,
    };
}

export type Order = ReturnType<typeof getOrder>
