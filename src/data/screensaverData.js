// Static data for the screensaver slide-show.
// Centralised so slide content and timing can be changed in one file.

import pic1 from '../assets/pic1.jpg';
import pic2 from '../assets/pic2.jpg';
import pic3 from '../assets/pic3.jpg';

export const SCREENSAVER_IMAGES = [
  { src: pic1, label: 'Sailing Lake' },
  { src: pic2, label: 'Highland River' },
  { src: pic3, label: 'Starlit Summit' },
];

export const DISPLAY_DURATION    = 3000;  // ms each slide is shown
export const TRANSITION_DURATION = 1200;  // ms for the cross-fade
