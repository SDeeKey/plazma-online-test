import { Icon } from '../../../shared/ui/Icon';
import s from './OrderFooter.module.scss';

interface OrderFooterProps {
    onOpenBuyer: () => void;
}

export const OrderFooter = ({ onOpenBuyer }: OrderFooterProps) => (
    <footer className={s['footer']}>
        <button onClick={onOpenBuyer}>
            <Icon name={'building'}/>
            Реквизиты покупателя
        </button>
        <span>Учебные данные. Счёт не предназначен для оплаты.</span>
    </footer>
);
