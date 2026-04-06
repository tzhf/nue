interface TocLink {
  id: string; // Anchor link (e.g., '#section-id')
  text: string; // Heading text
  depth: number; // Heading level (e.g., 2 for h2)
  children?: TocLink[]; // Optional nested links
}

interface SelectorConfig {
  selector: string; // A valid CSS selector string (e.g., 'main h2')
  depth: number; // The heading level (used for styling and nesting)
}
