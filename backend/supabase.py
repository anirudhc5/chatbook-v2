from supabase import create_client, Client
from config import settings

SUPABASE_URL = settings.supabase_url
SUPABASE_PUBLISHABLE_KEY = settings.supabase_publishable_key
SUPABASE_SECRET_KEY = settings.supabase_secret_key

supabase: Client = create_client(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
supabase_admin: Client = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)