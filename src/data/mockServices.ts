import type { Service } from '../types';

export const mockServices: Service[] = [
  {
    id: 1,
    name: 'Дополнительный багаж',
    description: 'Еще одно место багажа весом до 23 кг',
    price: 2500,
    category: 'baggage',
  },
  {
    id: 2,
    name: 'Выбор места',
    description: 'Возможность выбрать желаемое место в самолете',
    price: 800,
    category: 'seat',
  },
  {
    id: 3,
    name: 'Приоритетная посадка',
    description: 'Посадка в самолет в числе первых пассажиров',
    price: 1200,
    category: 'boarding',
  },
  {
    id: 4,
    name: 'Бизнес-зал',
    description: 'Доступ в зал ожидания бизнес-класса',
    price: 3500,
    category: 'lounge',
  },
  {
    id: 5,
    name: 'Питание на борту',
    description: 'Горячее питание во время полета',
    price: 1500,
    category: 'meal',
  },
  {
    id: 6,
    name: 'Страховка путешествия',
    description: 'Комплексная страховка на время поездки',
    price: 1800,
    category: 'insurance',
  },
];