// GIPHY asks apps using its API to show its approved "Powered By GIPHY" mark:
// https://developers.giphy.com/docs/api/#attribution
// Place the official file, unchanged, at giphy-attribution/powered-by-giphy.svg
// (or .png). Until it is in the repository, the footer shows the same words
// as text. Never redraw the mark.
const marks = import.meta.glob<string>(
  "./giphy-attribution/powered-by-giphy.{svg,png}",
  { eager: true, import: "default", query: "?no-inline" },
);
const bundledMark = Object.values(marks)[0];

export function GiphyAttribution({
  label,
  mark = bundledMark,
}: {
  label: string;
  // The approved mark's address. Tests pass one; the app uses the bundled file.
  mark?: string;
}) {
  return (
    <p className="composer-gif-picker__attribution">
      {mark ? (
        <img
          className="composer-gif-picker__attribution-mark"
          src={mark}
          alt={label}
        />
      ) : (
        label
      )}
    </p>
  );
}
