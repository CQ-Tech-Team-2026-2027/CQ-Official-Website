import type { Metadata } from 'next';
import { DashboardShell } from '@/features/studio';

export const metadata: Metadata = {
  title: 'Website Studio | CQ Official Website',
  description:
    'Browse current website photos and blogs, upload new gallery photos, and write stories for Communiqué.',
};

export default function DashboardPage() {
  return <DashboardShell />;
}
