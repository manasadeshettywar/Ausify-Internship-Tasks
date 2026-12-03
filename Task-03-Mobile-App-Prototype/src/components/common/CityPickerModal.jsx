import { Check, MapPin, X } from 'lucide-react';
import { HYDERABAD_AREAS } from '../../data/events';
import './ModalSheet.css';

export function CityPickerModal({ open, currentCity, onSelectCity, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="city-title">
      <div className="modal-sheet">
        <div className="modal-header">
          <div className="modal-title-group">
            <MapPin size={18} className="modal-title-icon" aria-hidden="true" />
            <h2 id="city-title">Hyderabad Areas</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close area picker">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="city-list">
          {HYDERABAD_AREAS.map((area) => {
            const active = area === currentCity;
            return (
              <button
                key={area}
                type="button"
                className={`city-option ${active ? 'is-active' : ''}`}
                onClick={() => {
                  onSelectCity(area);
                  onClose();
                }}
              >
                <span>{area}</span>
                {active && <Check size={17} aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
