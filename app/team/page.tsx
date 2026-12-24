import type { Metadata } from 'next';
import InnerPage from '@/components/inner-page';
export const metadata: Metadata = { title: 'Leadership Team' };
export default function Page() { return <InnerPage kind="team"/>; }
