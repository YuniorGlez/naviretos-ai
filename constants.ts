
import React from 'react';
import { Category, GameMode } from './types';

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  [Category.Icebreaker]: 'Ideal para conocerse y empezar la noche.',
  [Category.Spicy]: 'Tensión, miradas y chispas. No asume pareja.',
  [Category.Physical]: '¡A mover el esqueleto!',
  [Category.Crazy]: 'Cosas absurdas que no creerás.',
  [Category.Shameless]: 'Deja el sentido del ridículo en la puerta.',
  [Category.Christmas]: 'Retos temáticos de Papá Noel y Reyes.',
  [Category.Couples]: 'Especial para conectar con tu persona especial.',
  [Category.Drinking]: 'Retos con bebidas, brindis y juegos de tragos.',
  [Category.Family]: 'Preguntas y retos para unir a toda la familia.'
};

export const GAME_MODE_INFO: Record<GameMode, { description: string, icon: string, defaultCategories: Category[] }> = {
  [GameMode.Navidad]: {
    description: 'La experiencia clásica de estas fiestas.',
    icon: '🎄',
    defaultCategories: [Category.Christmas, Category.Icebreaker]
  },
  [GameMode.Copas]: {
    description: 'Brindis, juegos de beber y mucha risa.',
    icon: '🥂',
    defaultCategories: [Category.Drinking, Category.Shameless]
  },
  [GameMode.Familiar]: {
    description: 'Para todas las edades. Historias y retos suaves.',
    icon: '🏠',
    defaultCategories: [Category.Family, Category.Physical]
  },
  [GameMode.Picante]: {
    description: 'Tensión sexual y juegos de seducción.',
    icon: '🔥',
    defaultCategories: [Category.Spicy, Category.Couples]
  }
};
