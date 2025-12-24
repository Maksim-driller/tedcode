import type { Service } from '../types';
import './ServiceCard.css';

interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
  isAdded: boolean;
}

export const ServiceCard = ({ service, onAdd, isAdded }: ServiceCardProps) => {
  return (
    <div className="service-card">
      <div className="service-card__info">
        <h3 className="service-card__title">{service.name}</h3>
        <p className="service-card__description">{service.description}</p>
      </div>
      <div className="service-card__footer">
        <span className="service-card__price">{service.price.toLocaleString('ru-RU')} ₽</span>
        <button
          className={`service-card__button ${isAdded ? 'service-card__button--added' : ''}`}
          onClick={() => onAdd(service)}
          disabled={isAdded}
        >
          {isAdded ? 'Добавлено' : 'Добавить'}
        </button>
      </div>
    </div>
  );
};