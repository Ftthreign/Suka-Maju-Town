import type { RoadTuple } from '@/types/world';

export const TOWN_NAME = 'Kota Sukamaju';

/**
 * Roads: [name, x1, z1, x2, z2, width, kind]
 * kind: 'raya' | 'jalan' | 'gang' | 'tanah'
 */
export const ROADS: RoadTuple[] = [
  ['Jl. Raya Sukamaju', -92, 0, 156, 0, 10, 'raya'],
  ['Jl. Raya Sukamaju (barat)', -176, 0, -108, 0, 7, 'tanah'],
  ['Jl. Merdeka', 0, -100, 0, 108, 9, 'raya'],
  ['Jl. Kampus', -66, -82, 68.5, -82, 7, 'jalan'],
  ['Jl. Pasar', 65, -85.5, 65, 73, 7, 'jalan'],
  ['Jl. Stasiun', 65, -48, 123, -48, 6, 'jalan'],
  ['Jl. Sekolah', 0, 70, 96, 70, 6, 'jalan'],
  ['Gang Kenanga', -91, 40, 0, 40, 4.0, 'gang'],
  ['Gang Melati', -58, 0, -58, 90, 4.0, 'gang'],
  ['Gang Mawar', -60, 88, 46, 88, 4.0, 'gang'],
  ['Jl. Makam (barat)', -172, -46, -107, -46, 4.4, 'tanah'],
  ['Jl. Makam (timur)', -93, -46, 0, -46, 4.4, 'gang'],
  ['Jl. Desa Barat', -114, -108, -114, 72, 4.4, 'tanah'],
];
