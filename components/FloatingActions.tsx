import { Icon } from "./Icon";

export function FloatingActions() {
  return (
    <div className="floating-container">
      <a className="floating floating--whatsapp" href="#" aria-label="WhatsApp">
        <i className="bi bi-whatsapp text-lg" />
      </a>
      <a className="floating floating--top" href="#home" aria-label="Back to top">
        <i className="bi bi-arrow-up text-lg" />
      </a>
    </div>
  );
}
