import { createClientComponentClient } from '@supabase/ssr';
import { Database } from './database.types';

export const supabase = createClientComponentClient<Database>();

export default supabase;