import { Fragment } from 'react';
import type { Payer } from '../model/order';
import s from './BuyerDetails.module.scss';

interface BuyerDetailsProps {
    payer: Payer;
}

export const BuyerDetails = ({ payer }: BuyerDetailsProps) => {
    const fields = [
        {
            label: 'Организация',
            value: payer.name
        },
        {
            label: 'ИНН',
            value: payer.inn
        },
        {
            label: 'КПП',
            value: payer.kpp
        },
        {
            label: 'Адрес',
            value: payer.address
        },
        {
            label: 'Эл. почта',
            value: payer.email
        },
    ];

    return (
        <>
            <dl className={s['buyerFields']}>
                {
                    fields.map(({ label, value }) =>
                        <Fragment key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </Fragment>
                    )
                }
            </dl>
            <p>Учебные реквизиты. Не используйте для платежей.</p>
        </>
    );
};
