import './globals.css';
import Sidebar from '@/components/layout/sidebar';
import Navbar from '@/components/layout/navbar';

export const metadata = {
  title: 'TaskFlow Pro - SaaS Workspace',
  description: 'Enterprise AI Project & Task Management Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#080a0f] text-gray-100 min-h-screen">
        <Sidebar />
        <Navbar />
        <main className="ml-64 p-8">{children}</main>
      </body>
    </html>
  );
}
