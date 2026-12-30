import { useState, type SyntheticEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function ContactCTA() {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const MAX_CHARS = 1000;
  const email = 'hola@tu-dominio.com';
  const whatsappNumber = '5491100000000';
  const whatsappMessage = encodeURIComponent(
    'Hola, te contacto desde la web para consultar por un proyecto.'
  );

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('http://localhost:4000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: userEmail,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'No se pudo enviar el mensaje.');
      }

      setStatus('success');
      setFeedback(data.msg || 'Mensaje recibido. Te responderemos a la brevedad.');
      setName('');
      setUserEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error ? err.message : 'Error de conexión con el servidor.'
      );
    }
  };

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="bg-ink p-6 text-paper sm:p-10 md:p-16">
        <div className="max-w-2xl">
          <p className="mb-6 text-[11px] uppercase tracking-[0.22em] text-paper/60 sm:mb-8 sm:text-xs">
            → Enviar un mensaje
          </p>

          <h2 className="font-serif text-2xl leading-[1.15] tracking-[-0.03em] sm:text-3xl md:text-5xl">
            <span className="block font-light text-paper/80">
              ¿Tenés algún proyecto o pregunta?
            </span>
            <span className="mt-1 block font-semibold text-paper">
              Hablemos de ello.
            </span>
          </h2>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-paper px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-opacity duration-200 hover:opacity-85 sm:w-auto"
          >
            {showForm ? 'Cerrar formulario' : 'Contáctanos'}
          </button>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center rounded-full border border-paper/30 px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-paper transition-colors duration-200 hover:border-paper sm:w-auto"
          >
            WhatsApp
          </a>

          <a
            href={`mailto:${email}`}
            className="inline-flex w-full items-center justify-center rounded-full border border-transparent px-4 py-3 text-xs uppercase tracking-[0.15em] text-paper/70 transition-colors duration-200 hover:text-paper sm:w-auto"
          >
            {email}
          </a>
        </div>

        <AnimatePresence>
          {showForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onSubmit={handleSubmit}
              className="overflow-hidden"
            >
              <div className="mt-10 grid grid-cols-1 gap-7 border-t border-paper/15 pt-10 sm:mt-12 sm:gap-8 sm:pt-12 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Correo electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                </div>

                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-xs font-medium uppercase tracking-[0.15em] text-paper/70">
                    Mensaje
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={MAX_CHARS}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={`Cuéntanos sobre tu proyecto... (máximo ${MAX_CHARS} caracteres)`}
                    className="resize-none border-b border-paper/25 bg-transparent py-3 text-sm text-paper outline-none transition-colors placeholder:text-paper/35 focus:border-paper"
                  />
                  <div className="flex justify-end pt-1">
                    <span className="text-xs text-paper/50">
                      {message.length} / {MAX_CHARS} caracteres
                    </span>
                  </div>
                </div>
              </div>

              {feedback && (
                <p
                  className={`mt-6 text-xs sm:text-sm ${
                    status === 'success' ? 'text-paper' : 'text-red-300'
                  }`}
                >
                  {feedback}
                </p>
              )}

              <div className="mt-8">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-paper px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-ink transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                >
                  {status === 'sending' ? 'Enviando...' : 'Enviar mensaje →'}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
