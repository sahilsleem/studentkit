export interface CategoryVisual {
  pastel: string;
  pastelText: string;
  darkPastel: string;
  darkPastelText: string;
}

export const categoryVisuals: Record<string, CategoryVisual> = {
  // JellyKit 12 Categories (warm-harmonized pastels matching ExamStash palette)
  'images': {
    pastel: '#d3dcf6',
    pastelText: '#283d78',
    darkPastel: '#21293f',
    darkPastelText: '#a8bcf2'
  },
  'pdf': {
    pastel: '#f3cfc8',
    pastelText: '#7a2b20',
    darkPastel: '#3c211c',
    darkPastelText: '#f0aba0'
  },
  'data': {
    pastel: '#dce9bf',
    pastelText: '#334d14',
    darkPastel: '#253118',
    darkPastelText: '#b9d988'
  },
  'developer': {
    pastel: '#dcd4f2',
    pastelText: '#423175',
    darkPastel: '#29233d',
    darkPastelText: '#c3b5ee'
  },
  'text': {
    pastel: '#f5e2a8',
    pastelText: '#694d0c',
    darkPastel: '#3a3015',
    darkPastelText: '#edd07c'
  },
  'design': {
    pastel: '#f2cde0',
    pastelText: '#6d2549',
    darkPastel: '#3b1f2e',
    darkPastelText: '#eca8ca'
  },
  'files': {
    pastel: '#c6e5d5',
    pastelText: '#1a5237',
    darkPastel: '#1a3326',
    darkPastelText: '#92d6b3'
  },
  'utilities': {
    pastel: '#f3d4b2',
    pastelText: '#724112',
    darkPastel: '#3b2816',
    darkPastelText: '#efc08c'
  },
  'business': {
    pastel: '#e7d9c4',
    pastelText: '#5c4424',
    darkPastel: '#32291c',
    darkPastelText: '#dcc4a1'
  },
  'social': {
    pastel: '#f1c9d7',
    pastelText: '#6b233d',
    darkPastel: '#3a1d28',
    darkPastelText: '#e8a2ba'
  },
  'security': {
    pastel: '#c8e4ea',
    pastelText: '#18505c',
    darkPastel: '#1a3137',
    darkPastelText: '#90d2df'
  },
  'media': {
    pastel: '#e4d2ef',
    pastelText: '#532d6b',
    darkPastel: '#31233b',
    darkPastelText: '#d4b0ea'
  },

  // StudentKit Academic & STEM Categories
  'academic-grades': {
    pastel: '#f2d9b1',
    pastelText: '#6f4212',
    darkPastel: '#3b2d1a',
    darkPastelText: '#f0c98d'
  },
  'mathematics': {
    pastel: '#cfe0f5',
    pastelText: '#23446e',
    darkPastel: '#1e2c3f',
    darkPastelText: '#9ec1ee'
  },
  'geometry-trigonometry-matrices': {
    pastel: '#dfd2f0',
    pastelText: '#492b70',
    darkPastel: '#2d223d',
    darkPastelText: '#cab0ea'
  },
  'calculus-advanced-math': {
    pastel: '#cfd7ee',
    pastelText: '#2c3a6e',
    darkPastel: '#20263b',
    darkPastelText: '#adbcf0'
  },
  'statistics-probability': {
    pastel: '#f3e5b2',
    pastelText: '#634c10',
    darkPastel: '#382f16',
    darkPastelText: '#e8cf80'
  },
  'physics': {
    pastel: '#d6d4f2',
    pastelText: '#3a3275',
    darkPastel: '#25233d',
    darkPastelText: '#bab5ee'
  },
  'chemistry': {
    pastel: '#c6e5df',
    pastelText: '#17544a',
    darkPastel: '#19332e',
    darkPastelText: '#8fd4c7'
  },
  'biology-health-metrics': {
    pastel: '#f0ceca',
    pastelText: '#752b22',
    darkPastel: '#3b211e',
    darkPastelText: '#eba9a2'
  }
};

export function getCategoryVisual(slug: string): CategoryVisual {
  return categoryVisuals[slug] || {
    pastel: '#efe8db',
    pastelText: '#8a531d',
    darkPastel: '#2b261f',
    darkPastelText: '#e4aa63'
  };
}
