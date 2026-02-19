import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cgmujagudkiontvqimlz.supabase.co'
const supabaseAnonKey = 'sb_publishable_sRhq1WIDTWjvmBsjHia8SQ_MP7QkrKY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
