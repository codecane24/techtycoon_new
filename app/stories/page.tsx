import type { Metadata } from 'next';
import InnerPage from '@/components/inner-page';
export const metadata: Metadata = { title: 'Success Stories' };
export default function Page() { return <InnerPage kind="stories"/>; }
