import { HERO_IMAGE_URL } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">
                <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                  eco
                </span>
                <span>Cosmética botánica artesanal</span>
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              Conecta con la naturaleza, cuida tu piel
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Jabones naturales elaborados con ingredientes seleccionados para cuidar tu piel y
              respetar el planeta
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <a
                href="#jabones"
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>Descubrir productos</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#beneficios"
                className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full border border-light-primary bg-transparent text-light-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <span>Conocer nuestra esencia</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-lg pt-6 border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    psychiatry
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  Productos naturales
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    volunteer_activism
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  Elaboración artesanal
                </span>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <span className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-primary shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    recycling
                  </span>
                </span>
                <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
                  Compromiso ambiental
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container shadow-sm">
              <BotanicalImage
                src={HERO_IMAGE_URL}
                alt="Jabones artesanales ECO NATURA rodeados de hojas de salvia, flores botánicas y aceites naturales"
                fallbackTitle="ECO NATURA"
                className="w-full aspect-[4/3] lg:aspect-[16/13] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
