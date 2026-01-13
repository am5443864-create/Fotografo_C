import placeholder from '../assets/placeholder.svg'

export type GalleryCategory = 'Fotografía' | 'Video' | 'Marketing'

export type GalleryItem = {
  id: string
  title: string
  category: GalleryCategory
  year?: string
  client?: string
  description?: string
  coverSrc: string
}

export const galleryCategories: Array<GalleryCategory> = ['Fotografía', 'Video', 'Marketing']

export const gallery: GalleryItem[] = [
  {
    id: 'work-001',
    title: 'Editorial — Serie 01',
    category: 'Fotografía',
    year: '2026',
    client: 'Cliente',
    description: 'Descripción corta del proyecto (editable).',
    coverSrc: placeholder,
  },
  {
    id: 'work-002',
    title: 'Producto — Campaña',
    category: 'Fotografía',
    year: '2026',
    client: 'Marca',
    description: 'Luz limpia, composición mínima, enfoque en detalle.',
    coverSrc: placeholder,
  },
  {
    id: 'work-003',
    title: 'Reel — 30s',
    category: 'Video',
    year: '2026',
    client: 'Estudio',
    description: 'Corte dinámico, ritmo, color y storytelling.',
    coverSrc: placeholder,
  },
  {
    id: 'work-004',
    title: 'Brand Kit — Lanzamiento',
    category: 'Marketing',
    year: '2026',
    client: 'Startup',
    description: 'Identidad, dirección de arte, contenido y pauta.',
    coverSrc: placeholder,
  },
]
