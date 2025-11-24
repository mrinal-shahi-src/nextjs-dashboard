import { Inter, Lusitana } from 'next/font/google';
 
export const inter = Inter({ subsets: ['latin'] });

export const lusitana = Lusitana({
  weight: ['400', '700'], // Specifies normal (400) and bold (700) weights
  subsets: ['latin'],    // Specifies the Latin character set
});