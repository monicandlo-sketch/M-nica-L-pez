import { useEffect, useState, type FormEvent } from 'react';
import { FAQ_ITEMS, type ContactChannels } from '../data/catalog';

interface ContactSectionProps {
  channels: ContactChannels;
  onUpdateChannel: (field: keyof ContactChannels, value: string) => void;
  prefilledSubject: string;
}

export function ContactSection({
  channels,
  onUpdateChannel,
  prefilledSubject,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [asunto, setAsunto] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setAsunto(prefilledSubject);
      setSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contacto"
      className="py-16 lg:py-24 bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12">
        <div className="max-w-2xl mb-12 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-light-on-tertiary-container">
            Hablemos
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Contacto y preguntas frecuentes
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            ¿Tienes dudas sobre ingredientes, pedidos especiales o entregas? Escríbenos y te
            responderemos con gusto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start mb-16">
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8">
            <h3 className="font-headline text-headline-md text-light-on-surface mb-6">
              Envíanos una consulta
            </h3>
            <form
              id="contact-form"
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Nombre</span>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre completo"
                  className="w-full rounded px-4 py-3 bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Correo electrónico
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="w-full rounded px-4 py-3 bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Teléfono</span>
                <input
                  type="tel"
                  name="telefono"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  placeholder="+00 000 000 0000"
                  className="w-full rounded px-4 py-3 bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Asunto</span>
                <input
                  id="contact-subject"
                  type="text"
                  name="asunto"
                  required
                  value={asunto}
                  onChange={(e) => setAsunto(e.target.value)}
                  placeholder="Consulta sobre jabones o pedido"
                  className="w-full rounded px-4 py-3 bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">Mensaje</span>
                <textarea
                  name="mensaje"
                  rows={4}
                  required
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                  className="w-full rounded px-4 py-3 bg-light-surface border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:ring-2 focus:ring-light-primary-container focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-gutter-md pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-gutter-sm px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                  <span>Enviar consulta</span>
                </button>
                {submitted && (
                  <p id="contact-feedback" className="font-body text-body-md text-light-primary" role="status">
                    Consulta preparada correctamente. Conecta tu correo o WhatsApp para recibir
                    mensajes en vivo.
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Canales directos
                </h3>
                <span className="font-label text-label-sm px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant whitespace-nowrap">
                  Datos editables
                </span>
              </div>

              <ul className="flex flex-col gap-gutter-md">
                <li className="flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="channel-whatsapp"
                      className="font-label text-label-md text-light-on-surface block"
                    >
                      WhatsApp
                    </label>
                    <input
                      id="channel-whatsapp"
                      type="text"
                      value={channels.whatsapp}
                      onChange={(e) => onUpdateChannel('whatsapp', e.target.value)}
                      aria-label="Número de WhatsApp editable"
                      className="w-full font-body text-body-md text-light-on-surface-variant bg-transparent border-b border-transparent hover:border-light-outline-variant focus:border-light-primary focus:text-light-on-surface focus:outline-none py-0.5 transition-colors"
                    />
                  </div>
                </li>

                <li className="flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      photo_camera
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="channel-instagram"
                      className="font-label text-label-md text-light-on-surface block"
                    >
                      Instagram
                    </label>
                    <input
                      id="channel-instagram"
                      type="text"
                      value={channels.instagram}
                      onChange={(e) => onUpdateChannel('instagram', e.target.value)}
                      aria-label="Usuario de Instagram editable"
                      className="w-full font-body text-body-md text-light-on-surface-variant bg-transparent border-b border-transparent hover:border-light-outline-variant focus:border-light-primary focus:text-light-on-surface focus:outline-none py-0.5 transition-colors"
                    />
                  </div>
                </li>

                <li className="flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      mail
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="channel-email"
                      className="font-label text-label-md text-light-on-surface block"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="channel-email"
                      type="text"
                      value={channels.email}
                      onChange={(e) => onUpdateChannel('email', e.target.value)}
                      aria-label="Correo electrónico editable"
                      className="w-full font-body text-body-md text-light-on-surface-variant bg-transparent border-b border-transparent hover:border-light-outline-variant focus:border-light-primary focus:text-light-on-surface focus:outline-none py-0.5 transition-colors"
                    />
                  </div>
                </li>

                <li className="flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      location_on
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="channel-location"
                      className="font-label text-label-md text-light-on-surface block"
                    >
                      Ubicación
                    </label>
                    <input
                      id="channel-location"
                      type="text"
                      value={channels.location}
                      onChange={(e) => onUpdateChannel('location', e.target.value)}
                      aria-label="Ubicación editable"
                      className="w-full font-body text-body-md text-light-on-surface-variant bg-transparent border-b border-transparent hover:border-light-outline-variant focus:border-light-primary focus:text-light-on-surface focus:outline-none py-0.5 transition-colors"
                    />
                  </div>
                </li>

                <li className="flex items-start gap-gutter-sm">
                  <span className="w-10 h-10 rounded-full bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      schedule
                    </span>
                  </span>
                  <div className="flex-1 min-w-0">
                    <label
                      htmlFor="channel-hours"
                      className="font-label text-label-md text-light-on-surface block"
                    >
                      Horarios de atención
                    </label>
                    <input
                      id="channel-hours"
                      type="text"
                      value={channels.hours}
                      onChange={(e) => onUpdateChannel('hours', e.target.value)}
                      aria-label="Horarios editables"
                      className="w-full font-body text-body-md text-light-on-surface-variant bg-transparent border-b border-transparent hover:border-light-outline-variant focus:border-light-primary focus:text-light-on-surface focus:outline-none py-0.5 transition-colors"
                    />
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="max-w-3xl">
          <h3 className="font-headline text-headline-md text-light-on-surface mb-6">
            Preguntas frecuentes
          </h3>
          <div className="flex flex-col gap-gutter-sm">
            {FAQ_ITEMS.map((faq) => (
              <details
                key={faq.id}
                name="faq-group"
                open={faq.defaultOpen}
                className="group rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-5"
              >
                <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
                  <span>{faq.question}</span>
                  <span
                    className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-open:rotate-180 shrink-0"
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </summary>
                <div className="pt-3 font-body text-body-md text-light-on-surface-variant">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
