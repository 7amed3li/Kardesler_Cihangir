// Admin is authenticated and per-request; never prerender it.
export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }) {
  return children;
}
