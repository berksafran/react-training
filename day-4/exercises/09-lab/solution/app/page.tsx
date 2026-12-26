import { redirect } from 'next/navigation';

// Ana sayfa yok: / adresi listeye yönlendirir.
export default function Home() {
  redirect('/members');
}
