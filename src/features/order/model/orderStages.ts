export const stages = {
    received: {
        value: 'received',
        stepLabel: 'Принята',
        badgeText: 'Принята',
        cardHeading: 'Заявка получена',
        cardDescription: 'Проверяем список товаров. Затем подберём предложения поставщиков. Пока от вас ничего не требуется.',
    },
    matching: {
        value: 'matching',
        stepLabel: 'Подбор товаров',
        badgeText: 'В работе',
        cardHeading: 'Подбираем товары',
        cardDescription: 'Уточняем цену и срок отгрузки для последней позиции. Пока от вас ничего не требуется.',
    },
    review: {
        value: 'review',
        stepLabel: 'Согласование',
        badgeText: 'Нужно решение',
        cardHeading: 'Проверьте предложение',
        cardDescription: 'Можно согласовать выбранные позиции сейчас или дождаться подбора тройника DN160/110.',
    },
    completed: {
        value: 'completed',
        stepLabel: 'Завершена',
        badgeText: 'Завершена',
        cardHeading: 'Предложение согласовано',
        cardDescription: 'Тройник DN160/110 подберём отдельно. Действий не требуется.',
    },
} as const;

export type StageType = keyof typeof stages;
export const stageOrder = Object.keys(stages) as StageType[];
