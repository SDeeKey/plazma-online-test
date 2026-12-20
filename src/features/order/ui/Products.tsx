import clsx from 'clsx';
import { useState } from 'react';
import { Icon } from '../../../shared/ui/Icon';
import { money } from '../model/invoice';
import type { Order } from '../model/order';
import { stages, type StageType } from '../model/orderStages';
import { filterItems, productFilter, type Filter, type Item } from '../model/productFilters';
import s from './Products.module.scss';

const columns = [
    '№',
    'Ваша заявка',
    'Предложение поставщика',
    'Кол-во',
    'Цена за ед.',
    'Сумма',
    'Отгрузка',
];

const filters: { key: Filter; label: string }[] = [
    { key: productFilter.all, label: 'Все' },
    { key: productFilter.matched, label: 'Подобраны' },
    { key: productFilter.pending, label: 'В подборе' },
];

const productName = (text: string) => {
    return text.replace(/(\d) (м|мм)(?=\s|$)/gu, '$1\u00a0$2');
};

interface ProductProp {
    item: Item;
    stage: StageType;
}

const ProductRow = ({ item, stage }: ProductProp) => {
    const eta = item.shippingEta
        ?.replace('-', '–')
        .replace('рабочих', 'раб.')
        .split(' после оплаты');

    return (
        <tr>
            <td data-label={columns[0]}>
                {item.id}
            </td>
            <td data-label={columns[1]}>
                {productName(item.clientName)}
            </td>
            <td data-label={columns[2]}>
                {
                    item.supplierName
                        ? (
                            <>
                                {productName(item.supplierName)}
                                <small>Арт. {item.supplierSku}</small>
                            </>
                        ) : (
                            <>
                                <span className={s['waiting']}>
                                    <Icon name={'clock'}/>
                                    {' '}
                                    {stage === stages.received.value ? 'Ожидает подбора' : 'В подборе'}
                                </span>
                                <small>
                                    {
                                        stage === stages.received.value
                                            ? 'Цены пока нет'
                                            : stage === stages.completed.value
                                                ? 'Подберём отдельно'
                                                : 'Не входит в счёт'
                                    }
                                </small>
                            </>
                        )
                }
            </td>
            <td data-label={columns[3]}>
                {item.quantity}&nbsp;{item.unit}
            </td>
            <td data-label={columns[4]}>
                {item.unitPriceKopecks == null ? '—' : money(item.unitPriceKopecks)}
            </td>
            <td data-label={columns[5]}>
                {item.lineTotalKopecks == null ? '—' : money(item.lineTotalKopecks)}
            </td>
            <td data-label={columns[6]}>
                {
                    eta
                        ? (
                            <>
                                <Icon name={'truck'}/>
                                {eta[0]}
                                {eta.length > 1 && <small>после оплаты</small>}
                            </>
                        ) : 'Уточняется'

                }
            </td>
        </tr>
    );
};

export const Products = ({ order }: { order: Order }) => {
    const [ query, setQuery ] = useState('');
    const [ filter, setFilter ] = useState<Filter>(productFilter.all);
    const { items, count, invoice, ratio, stage } = order;

    const counts = {
        [ productFilter.all ]: items.length,
        [ productFilter.matched ]: count,
        [ productFilter.pending ]: items.length - count,
    };
    const results = filterItems(items, filter, query);

    const reset = () => {
        setFilter(productFilter.all);
        setQuery('');
    };

    return (
        <section
            className={clsx(
                s['goods'],
                s['card']
            )}
            aria-labelledby={'items-title'}
        >
            <div className={s['toolbar']}>
                <h2 id={'items-title'}>Состав заявки</h2>
                <div
                    className={s['filters']}
                    role={'group'}
                    aria-label={'Фильтр товаров'}
                >
                    {
                        filters.map(({ key, label }) =>
                            <button
                                key={key}
                                aria-pressed={filter === key}
                                onClick={() => setFilter(key)}
                            >
                                {label}
                                {' '}
                                <span>{counts[key]}</span>
                            </button>
                        )
                    }
                </div>
                <label className={s['search']}>
                    <Icon name={'search'}/>
                    <input
                        type={'search'}
                        aria-label={'Поиск по товарам или артикулу'}
                        placeholder={'Поиск по товарам'}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                </label>
            </div>
            <table aria-label={'Товары заявки'}>
                <colgroup>
                    { columns.map(label => <col key={label}/>) }
                </colgroup>
                <thead>
                    <tr>
                        {
                            columns.map(label =>
                                <th
                                    key={label}
                                    scope={'col'}
                                >
                                    {label}
                                </th>
                            )
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        results.map(item =>
                            <ProductRow
                                key={item.id}
                                item={item}
                                stage={stage}
                            />
                        )
                    }
                </tbody>
            </table>
            {
                results.length === 0 &&
                    <div className={s['empty']}>
                        <p>Нет товаров по этим условиям</p>
                        <button
                            className={s['outline']}
                            onClick={reset}
                        >
                            Сбросить фильтры
                        </button>
                    </div>
            }
            <p
                className={s['sr']}
                role={'status'}
            >
                Найдено позиций: {results.length}
            </p>
            <div className={s['summary']}>
                <span>
                    {invoice ? 'Итого по счёту · ' + ratio + ' позиций' : 'Цены уточняются'}
                </span>
                <strong>{invoice?.amount}</strong>
            </div>
        </section>
    );
};
