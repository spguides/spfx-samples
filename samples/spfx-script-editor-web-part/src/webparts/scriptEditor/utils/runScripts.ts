import { SPComponentLoader } from '@microsoft/sp-loader';

const JS_TYPES: string[] = ['', 'text/javascript', 'application/javascript'];

/**
 * Runs the <script> tags inside a container one after another, in the order
 * they appear in the pasted code. Browsers never run scripts added with
 * innerHTML, so we pull each one out and run it ourselves.
 * Returns one message per script that failed (empty array = all good).
 */
export async function runScripts(container: HTMLElement): Promise<string[]> {
  const errors: string[] = [];
  const scripts: HTMLScriptElement[] = Array.from(container.querySelectorAll('script'));

  for (const script of scripts) {
    const type: string = (script.getAttribute('type') || '').trim().toLowerCase();
    if (JS_TYPES.indexOf(type) === -1) {
      continue; // JSON, templates and other data blocks stay as they are
    }

    script.remove(); // the inert copy is no longer needed in the page

    try {
      if (script.src) {
        // External file: SharePoint's Content Security Policy only allows it
        // when its URL is listed in Trusted script sources.
        await SPComponentLoader.loadScript(script.src);
      } else if (script.text.trim()) {
        // Inline code: CSP blocks inline <script> elements on modern pages,
        // but 'unsafe-eval' stays allowed, so we run the code as a function.
        // eslint-disable-next-line no-new-func
        const run = new Function(script.text);
        run.call(window);
      }
    } catch (error) {
      const name: string = script.src || 'inline script';
      errors.push(`${name}: ${(error as Error).message}`);
    }
  }

  return errors;
}
