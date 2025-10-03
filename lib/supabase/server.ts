import { createServerComponentClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { Database } from './database.types';

export const createClient = () => {
  const cookieStore = cookies();
  return createServerComponentClient<Database>({
    cookies: () => cookieStore,
  });
};

export const supabaseAdmin = createServerComponentClient<Database>({
  cookies: () => cookies(),
  supabaseKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
});