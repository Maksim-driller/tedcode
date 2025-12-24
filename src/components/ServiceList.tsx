import type { Service } from '../types';
import { ServiceCard } from './ServiceCard';
import './ServiceList.css';

interface ServiceListProps {
  services: Service[];
  onAddService: (service: Service) => void;
  selectedServiceIds: number[];
}

export const ServiceList = ({ services, onAddService, selectedServiceIds }: ServiceListProps) => {
  return (
    <section className="service-list">
      <h2 className="service-list__title">Доступные услуги</h2>
      <div className="service-list__grid">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onAdd={onAddService}
            isAdded={selectedServiceIds.includes(service.id)}
          />
        ))}
      </div>
    </section>
  );
};