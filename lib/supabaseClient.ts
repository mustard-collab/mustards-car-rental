import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://deqxuxyphcmuiwvxenoc.supabase.co'
const supabaseKey = 'sb_publishable_Nk-n9lju7B5PIP9XjVl_4A_IhYQugZx'

export const supabase = createClient(supabaseUrl, supabaseKey)