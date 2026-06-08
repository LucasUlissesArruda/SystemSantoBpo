// ==========================================
// GERENCIADOR DE TEMPLATES
// ==========================================

import type { PresentationTemplate } from '../types';

const STORAGE_KEY = 'presentation_templates';

export const DEFAULT_TEMPLATE: PresentationTemplate = {
  id: 'brand-corporativo',
  name: 'Corporativo Marca',
  primaryColor: '#4F4952',
  secondaryColor: '#A1978F',
  accentColor: '#9D7E52',
  backgroundColor: '#FFFFFF',
  textColor: '#4F4952',
  fontFamily: "'Inter', sans-serif",
};

export const TEMPLATES: PresentationTemplate[] = [
  DEFAULT_TEMPLATE,
  {
    id: 'corporate-dark',
    name: 'Corporativo Escuro',
    primaryColor: '#1B2A4A',
    secondaryColor: '#2D4A7A',
    accentColor: '#00D4AA',
    backgroundColor: '#0F1923',
    textColor: '#FFFFFF',
    fontFamily: "'Inter', sans-serif",
  },
  {
    id: 'corporate-blue',
    name: 'Corporativo Azul',
    primaryColor: '#1E3A5F',
    secondaryColor: '#4A90D9',
    accentColor: '#00BFA6',
    backgroundColor: '#F5F7FA',
    textColor: '#1E293B',
    fontFamily: "'Inter', sans-serif",
  },
  {
    id: 'modern-green',
    name: 'Moderno Verde',
    primaryColor: '#065F46',
    secondaryColor: '#10B981',
    accentColor: '#F59E0B',
    backgroundColor: '#F0FDF4',
    textColor: '#1E293B',
    fontFamily: "'Inter', sans-serif",
  },
  {
    id: 'elegant-purple',
    name: 'Elegante Roxo',
    primaryColor: '#4C1D95',
    secondaryColor: '#7C3AED',
    accentColor: '#F472B6',
    backgroundColor: '#FAF5FF',
    textColor: '#1E293B',
    fontFamily: "'Inter', sans-serif",
  },
];

export function getSavedTemplates(): PresentationTemplate[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return [...TEMPLATES, ...JSON.parse(saved)];
    }
  } catch {
    // ignore
  }
  return TEMPLATES;
}

export function saveCustomTemplate(template: PresentationTemplate): void {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const custom: PresentationTemplate[] = saved ? JSON.parse(saved) : [];
    const idx = custom.findIndex(t => t.id === template.id);
    if (idx >= 0) {
      custom[idx] = template;
    } else {
      custom.push(template);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(custom));
  } catch {
    // ignore
  }
}

export function deleteCustomTemplate(templateId: string): void {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const custom: PresentationTemplate[] = JSON.parse(saved);
      const filtered = custom.filter(t => t.id !== templateId);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
  } catch {
    // ignore
  }
}
