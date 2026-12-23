import { Router } from 'express';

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