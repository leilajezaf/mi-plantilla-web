import type { ArchiveItem } from '../types/content';

const API_URL = 'http://localhost:4000/api';

export async function fetchArchive(): Promise<ArchiveItem[]> {
  const response = await fetch(`${API_URL}/archive`);
  if (!response.ok) {
    throw new Error('Error al cargar los registros del archivo');
  }
  return response.json();
}