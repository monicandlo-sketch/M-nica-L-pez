import { useState } from 'react';
import type { ContactChannels } from '../data/catalog';

interface FooterProps {
  channels: ContactChannels;
}

type LegalModalType = 'privacy' | 'terms' | null;

export function Footer({ channels }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <>
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface py-12 border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-10 border-b border-light-outline/30">
            <div className="md:col-span-5 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-inverse-primary text-light-on-primary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    spa
                  </span>
                </span>
                <span className="font-headline text-headline-md text-light-inverse-on-surface">
                  ECO NATURA
                </span>
              </div>
              <p className="font-body text-body-md text-light-inverse-on-surface/80 max-w-sm">
                Cosmética artesanal pensada para tu piel y el planeta. Jabones naturales elaborados
                con respeto y dedicación.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <h4 className="font-label text-label-md uppercase text-light-inverse-primary">
                Secciones
              </h4>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md">
                <li>
                  <a href="#inicio" className="hover:text-light-inverse-primary transition-colors">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#jabones" className="hover:text-light-inverse-primary transition-colors">
                    Jabones
                  </a>
                </li>
                <li>
                  <a
                    href="#beneficios"
                    className="hover:text-light-inverse-primary transition-colors"
                  >
                    Beneficios
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonios"
                    className="hover:text-light-inverse-primary transition-colors"
                  >
                    Testimonios
                  </a>
                </li>
                <li>
                  <a href="#contacto" className="hover:text-light-inverse-primary transition-colors">
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <h4 className="font-label text-label-md uppercase text-light-inverse-primary">
                Contacto y Redes
              </h4>
              <p className="font-body text-body-md text-light-inverse-on-surface/80">
                {channels.email}
              </p>
              <p className="font-body text-body-md text-light-inverse-on-surface/80">
                WhatsApp: {channels.whatsapp.replace(' (clic para editar)', '')}
              </p>
              <p className="font-body text-body-md text-light-inverse-on-surface/80">
                Instagram: {channels.instagram}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-label-md text-light-inverse-on-surface/70">
            <p>© 2026 ECO NATURA. Todos los derechos reservados.</p>
            <div className="flex items-center gap-gutter-lg">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-light-inverse-on-surface transition-colors cursor-pointer"
              >
                Política de privacidad
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-light-inverse-on-surface transition-colors cursor-pointer"
              >
                Términos y condiciones
              </button>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/60"
          onClick={() => setLegalModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="w-full max-w-lg bg-light-surface border border-light-outline-variant rounded-xl p-6 sm:p-8 shadow-xl flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id="legal-modal-title" className="font-headline text-headline-md text-light-on-surface">
                {legalModal === 'privacy' ? 'Política de privacidad' : 'Términos y condiciones'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Cerrar ventana"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface hover:bg-light-surface-container-high cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {legalModal === 'privacy'
                ? 'ECO NATURA utiliza la información de contacto únicamente para responder consultas y coordinar pedidos artesanales. Los datos editados en el catálogo, carrito y canales directos se conservan de forma local en tu navegador.'
                : 'Nuestros jabones artesanales son productos cosméticos de uso diario elaborados con aceites vegetales y extractos botánicos. No reemplazan tratamientos médicos ni dermatológicos. Los precios y existencias pueden ajustarse según disponibilidad de cada lote.'}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="self-end px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-on-primary-container transition-colors cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </>
  );
}
