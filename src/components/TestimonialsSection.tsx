import { useState } from 'react';
import type { TestimonialItem } from '../data/catalog';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  onUpdateTestimonial: (id: string, quote: string, author: string) => void;
  onShareExperienceClick: () => void;
}

export function TestimonialsSection({
  testimonials,
  onUpdateTestimonial,
  onShareExperienceClick,
}: TestimonialsSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftQuote, setDraftQuote] = useState('');
  const [draftAuthor, setDraftAuthor] = useState('');

  const startEditing = (item: TestimonialItem) => {
    setEditingId(item.id);
    setDraftQuote(item.quote);
    setDraftAuthor(item.author);
  };

  const saveEdit = (id: string) => {
    onUpdateTestimonial(id, draftQuote.trim() || '«Reseña personalizada.»', draftAuthor.trim() || 'Cliente');
    setEditingId(null);
  };

  return (
    <section id="testimonios" className="py-16 lg:py-24 bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-light-tertiary">
              Comunidad ECO NATURA
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Experiencias con nuestros jabones
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Espacio diseñado para mostrar reseñas de clientes.
            </p>
          </div>

          <div className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border border-light-outline-variant self-start md:self-auto">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              info
            </span>
            <span className="font-label text-label-md">
              Contenido de ejemplo editable (demostración)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-10">
          {testimonials.map((item) => {
            const isEditing = editingId === item.id;
            return (
              <article
                key={item.id}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-gutter-md h-full"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div
                      className="flex items-center gap-0.5 text-light-on-tertiary-container"
                      aria-label="Valoración de demostración 5 de 5 estrellas"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className="material-symbols-outlined material-symbols-filled text-title-md"
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {item.badgeLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => (isEditing ? saveEdit(item.id) : startEditing(item))}
                        aria-label={isEditing ? 'Guardar reseña' : `Editar ${item.badgeLabel}`}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                          {isEditing ? 'check' : 'edit'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={draftQuote}
                      onChange={(e) => setDraftQuote(e.target.value)}
                      aria-label="Texto de reseña"
                      className="w-full rounded px-3 py-2 bg-light-surface border border-light-primary font-body text-body-md text-light-on-surface focus:outline-none"
                    />
                  ) : (
                    <p className="font-body text-body-md text-light-on-surface text-pretty">
                      {item.quote}
                    </p>
                  )}
                </div>

                <header className="flex items-center gap-gutter-sm pt-4 border-t border-light-outline-variant">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-title text-title-md shrink-0 ${item.avatarColorClass}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    {isEditing ? (
                      <input
                        type="text"
                        value={draftAuthor}
                        onChange={(e) => setDraftAuthor(e.target.value)}
                        aria-label="Nombre del autor"
                        className="w-full rounded px-2 py-1 bg-light-surface border border-light-primary font-title text-title-md text-light-on-surface focus:outline-none"
                      />
                    ) : (
                      <h3 className="font-title text-title-md text-light-on-surface truncate">
                        {item.author}
                      </h3>
                    )}
                    <p className="font-body text-label-md text-light-on-surface-variant truncate">
                      {item.productName}
                    </p>
                  </div>
                </header>
              </article>
            );
          })}
        </div>

        <div className="rounded-lg bg-light-surface-container p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md border border-light-outline-variant">
          <div>
            <h3 className="font-title text-title-lg text-light-on-surface">
              ¿Ya probaste nuestros jabones artesanales?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Cuéntanos cómo fue tu experiencia para compartirla con nuestra comunidad.
            </p>
          </div>
          <a
            href="#contacto"
            id="share-experience-cta"
            onClick={onShareExperienceClick}
            className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-on-primary-container transition-colors duration-state-change shrink-0 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              rate_review
            </span>
            <span>Compartir mi experiencia</span>
          </a>
        </div>
      </div>
    </section>
  );
}
