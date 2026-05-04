import { redirect } from 'next/navigation';
import { siteSettings } from '@/config/siteSettings';
import FoundingMonthClient from './FoundingMonthClient';

export default function FoundingMonthPage() {
  // If founding month is disabled, redirect to home
  if (!siteSettings.showFoundingMonth) {
    redirect('/');
  }

  return <FoundingMonthClient />;
}
