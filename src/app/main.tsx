import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './global.scss';
import { OrderPage } from '../features/order/ui/OrderPage';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <OrderPage/>
    </StrictMode>,
);
