import { Router, Request, Response } from 'express';

export const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.json({ status: 'ok', message: 'API editorial funcionando' });
});

apiRouter.get('/archive', (_req, res) => {
  res.json([
    {
      id: '1',
      index: '001',
      title: 'Sistema de Diseño Tipográfico',
      category: 'Dirección de Arte',
      year: '2026',
      href: '#',
    },
    {
      id: '2',
      index: '002',
      title: 'E-Commerce Minimalista Full Stack',
      category: 'Ingeniería Web',
      year: '2026',
      href: '#',
    },
    {
      id: '3',
      index: '003',
      title: 'Archivo & Catálogo Interactivo',
      category: 'UI / UX',
      year: '2025',
      href: '#',
    },
  ]);
});

apiRouter.post('/contact', (req: Request, res: Response) => {
  const { name, email, message } = req.body as {
    name?: string;
    email?: string;
    message?: string;
  };

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    res.status(400).json({ error: 'Completá todos los campos.' });
    return;
  }

  if (message.length > 1000) {
    res.status(400).json({ error: 'El mensaje supera los 1000 caracteres.' });
    return;
  }

  console.log('Nuevo contacto recibido:', { name, email, message });

  res.status(200).json({
    ok: true,
    msg: 'Mensaje recibido. Te responderemos a la brevedad.',
  });
});