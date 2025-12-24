import { useState } from 'react';
import { ServiceList } from './components/ServiceList';
import { Summary } from './components/Summary';
import { mockServices } from './data/mockServices';
import type { Service, SelectedService } from './types';
import './App.css';

function App() {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => {
      const existing = prev.find((s) => s.id === service.id);
      if (existing) {
        return prev.map((s) =>
          s.id === service.id ? { ...s, quantity: s.quantity + 1 } : s
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const handleRemoveService = (serviceId: number) => {
    setSelectedServices((prev) => prev.filter((s) => s.id !== serviceId));
  };

  const handleCheckout = () => {
    alert(
      `Заказ оформлен!\n\nУслуги:\n${selectedServices
        .map((s) => `${s.name} x${s.quantity} - ${(s.price * s.quantity).toLocaleString('ru-RU')} ₽`)
        .join('\n')}\n\nИтого: ${selectedServices
        .reduce((sum, s) => sum + s.price * s.quantity, 0)
        .toLocaleString('ru-RU')} ₽`
    );
  };

  const selectedServiceIds = selectedServices.map((s) => s.id);

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Дополнительные услуги</h1>
        <p className="app__subtitle">Сделайте ваш полет комфортнее</p>
      </header>

      <main className="app__main">
        <ServiceList
          services={mockServices}
          onAddService={handleAddService}
          selectedServiceIds={selectedServiceIds}
        />
        <Summary
          selectedServices={selectedServices}
          onRemoveService={handleRemoveService}
          onCheckout={handleCheckout}
        />
      </main>
    </div>
  );
}

export default App;
