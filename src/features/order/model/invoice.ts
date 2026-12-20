import type source from '../data/order.json';
import { itemStatus } from './statuses.js';

const rubles = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });

export const money = (kopecks: number) => {
    return rubles.format(kopecks / 100) + '\u00a0₽';
}

export const checkInvoice = (order: typeof source) => {
    const matched = order.items.filter(item => item.status === itemStatus.matched);
    const sum = matched.reduce((acc, item) => {
        if (item.unitPriceKopecks == null || !item.supplierName ||
            item.quantity * item.unitPriceKopecks !== item.lineTotalKopecks) {
            throw new Error('Некорректная позиция № ' + item.id);
        }
        return acc + item.lineTotalKopecks;
    }, 0);
    if (order.items.length !== order.totalCount || matched.length !== order.processedCount ||
        sum !== order.totalKopecks) {
        throw new Error('Итог не совпадает со счётом');
    }
    return sum;
}
