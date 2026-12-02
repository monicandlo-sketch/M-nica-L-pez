import { BENEFIT_PILLARS, ECO_COMMITMENT_IMAGE_URL } from '../data/catalog';
import { BotanicalImage } from './BotanicalImage';

const SUSTAINABILITY_HIGHLIGHTS = [
  'Sin plásticos de un solo uso',
  'Papel kraft reciclado',
  'Fórmulas biodegradables',
];

export function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="py-16 lg:py-24 bg-light-surface-container border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12">
        <div className="max-w-2xl mb-12 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-on-tertiary-container">
            Nuestra Esencia
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Beneficios de elegir cosmética consciente
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Cada barra de jabón nace de un proceso respetuoso con tu rutina diaria y con el entorno
            natural.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch mb-16">
          {BENEFIT_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 sm:p-8 flex flex-col gap-gutter-md h-full"
            >
              <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  {pillar.icon}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{pillar.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6">
              <BotanicalImage
                src={ECO_COMMITMENT_IMAGE_URL}
                alt="Jabones naturales envueltos en papel reciclado con cordel de yute e ingredientes botánicos"
                fallbackTitle="Sostenibilidad real"
                className="w-full h-full min-h-[280px] max-h-[440px] object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center gap-gutter-md">
              <span className="font-label text-label-md uppercase text-light-primary">
                Sostenibilidad real
              </span>
              <h3 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface text-balance">
                Nuestro compromiso con el planeta
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                En ECO NATURA reducimos nuestra huella desde la selección de materias primas hasta
                la puerta de tu hogar. Trabajamos con empaques compostables y reciclables, fórmulas
                biodegradables y producción responsable sin desperdicio innecesario.
              </p>
              <div className="flex flex-wrap gap-gutter-sm pt-2">
                {SUSTAINABILITY_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-light-surface-container font-label text-label-md text-light-on-surface"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
