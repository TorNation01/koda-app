import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useUser } from '@supabase/auth-helpers-react';

export function Protected({ children }: { children: React.ReactNode }) {
  const user = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.replace('/login');
  }, [user, router]);

  if (!user) return null;
  return <>{children}</>;
}
