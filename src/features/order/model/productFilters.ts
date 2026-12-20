import type source from '../data/order.json';
import { itemStatus } from './statuses.js';

export type Item = typeof source.items[number]
export const productFilter = { all: 'all', ...itemStatus } as const;
export type Filter = (typeof productFilter)[keyof typeof productFilter]

export const filterItems = (items: Item[], filter: Filter, query: string) => {
    const term = query.toLowerCase().trim();
    return items.filter(item =>
        (filter === productFilter.all || item.status === filter) &&
        [item.clientName, item.supplierName, item.supplierSku].some(value =>
            value?.toLowerCase().includes(term),
        ),
    );
};
