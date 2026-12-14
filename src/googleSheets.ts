import { wedding } from './weddingConfig';

type SheetName = 'rsvp' | 'wishes';
type SheetPayload = Record<string, string | number>;

/** Saves one row, and throws unless the Apps Script confirms it was written. */
export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<void> {
  if (!wedding.googleScriptUrl) {
    throw new Error('googleScriptUrl is not set in src/weddingConfig.ts');
  }

  // A URLSearchParams body is a "simple" request, so the browser sends no CORS
  // preflight (Apps Script cannot answer one) and the JSON reply is readable.
  const response = await fetch(wedding.googleScriptUrl, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });
  const result = await response.json();
  if (!result.ok) throw new Error(result.error || 'Google Sheets did not save the response');
}
