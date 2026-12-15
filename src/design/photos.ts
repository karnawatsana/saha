import type { ImageSourcePropType } from 'react-native';

/**
 * Optional photography. Leave a key undefined to use the typographic/geometric fallback.
 * To add real images, drop files into src/assets/photos/ and require them here, e.g.
 *   sunita: require('../assets/photos/sunita.jpg'),
 *   lunch: require('../assets/photos/lunch.jpg'),
 * Use honest, observational portraits and consented photographs only.
 */
export const photos: Partial<Record<'sunita' | 'kavita' | 'ramesh' | 'suresh' | 'lunch', ImageSourcePropType>> = {};
