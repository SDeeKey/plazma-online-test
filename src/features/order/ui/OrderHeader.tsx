import clsx from 'clsx';
import { Icon } from '../../../shared/ui/Icon';
import s from './OrderHeader.module.scss';

interface OrderHeaderProps {
    buyerName: string;
    onOpenBuyer: () => void;
    onOpenDocuments: () => void;
    onOpenOrders: () => void;
}

export const OrderHeader = (props: OrderHeaderProps) => {
    const { buyerName, onOpenBuyer, onOpenDocuments, onOpenOrders } = props;

    return (
        <header className={s['header']}>
            <div
                className={clsx(
                    s['wrap'],
                    s['bar']
                )}
            >
                <a
                    className={s['brand']}
                    href={'./'}
                >
                    <img
                        src={'./mark.svg'}
                        width={'39'}
                        height={'39'}
                        alt={''}
                    />
                    Плазма
                </a>
                <nav aria-label={'Кабинет'}>
                    <button
                        className={s['active']}
                        onClick={onOpenOrders}
                    >
                        <Icon name={'list'}/>
                        Мои заявки
                    </button>
                    <button onClick={onOpenDocuments}>
                        <Icon name={'file'}/>
                        Документы
                    </button>
                </nav>
                <button
                    className={s['company']}
                    onClick={onOpenBuyer}
                    aria-label={'Реквизиты покупателя'}
                >
                    <span className={s['avatar']}>
                        УП
                    </span>
                    <span className={s['companyName']}>
                        {buyerName}
                    </span>
                    <Icon
                        name={'down'}
                        className={s['chevron']}
                    />
                </button>
            </div>
        </header>
    );
};
