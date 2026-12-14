// Toute adresse inconnue affiche la page 404 dans la bonne langue
import {notFound} from 'next/navigation';

export default function Missing() {
  notFound();
}
