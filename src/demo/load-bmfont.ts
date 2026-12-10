// @ts-expect-error parse-bmfont-xml does not provide TypeScript declarations.
import parseBMFontXml from "parse-bmfont-xml";

type FontCallback = (error: Error | null, font?: unknown) => void;

export default function loadBMFont(url: string, callback: FontCallback): void {
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`http status code: ${response.status}`);
      }
      return response.text();
    })
    .then((source) => callback(null, parseBMFontXml(source)))
    .catch((error: unknown) =>
      callback(error instanceof Error ? error : new Error(String(error))),
    );
}
