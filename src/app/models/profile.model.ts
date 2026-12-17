/**
 * Datenbank-Zeile aus der Tabelle `public.profiles`.
 * Wird automatisch über Auth-Trigger angelegt und mit `auth.users` synchronisiert.
 */
export interface ProfileRow {
  id: string;
  first_name: string;
  last_name: string;
  created_at: string;
  email: string | null;
}
