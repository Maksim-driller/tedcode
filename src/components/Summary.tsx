import type { SelectedService } from '../types';
import './Summary.css';

interface SummaryProps {
  selectedServices: SelectedService[];
  onRemoveService: (serviceId: number) => void;
  onCheckout: () => void;
}

export const Summary = ({ selectedServices, onRemoveService, onCheckout }: SummaryProps) => {
  const total = selectedServices.reduce((sum, service) => sum + service.price * service.quantity, 0);

  if (selectedServices.length === 0) {
    return (
      <aside className="summary summary--empty">
        <h2 className="summary__title">Итого</h2>
        <p className="summary__empty-text">Вы еще не выбрали ни одной услуги</p>
      </aside>
    );
  }

  return (
    <aside className="summary">
      <h2 className="summary__title">Итого</h2>

      <div className="summary__list">
        {selectedServices.map((service) => (
          <div key={service.id} className="summary__item">
            <div className="summary__item-info">
              <span className="summary__item-name">{service.name}</span>
              {service.quantity > 1 && (
                <span className="summary__item-quantity">×{service.quantity}</span>
              )}
            </div>
            <div className="summary__item-actions">
              <span className="summary__item-price">
                {(service.price * service.quantity).toLocaleString('ru-RU')} ₽
              </span>
              <button
                className="summary__item-remove"
                onClick={() => onRemoveService(service.id)}
                aria-label="Удалить услугу"
              >
                ×
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="summary__total">
        <span className="summary__total-label">Общая сумма:</span>
        <span className="summary__total-amount">{total.toLocaleString('ru-RU')} ₽</span>
      </div>

      <button className="summary__checkout" onClick={onCheckout}>
        Оформить заказ
      </button>
    </aside>
  );
};