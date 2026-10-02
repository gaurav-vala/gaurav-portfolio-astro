export interface BlogSection {
  id: string;
  label: string;
}

/**
 * Safely sanitizes blog HTML content from DEV.to/Hashnode:
 * - Strips unstyled DEV.to fullscreen code zoom pointer SVGs & buttons
 * - Preserves exact HTML tag balancing so container layout is never broken
 */
export function cleanBlogHtml(html: string): string {
  if (!html) return "";

  return html
    // Remove DEV.to fullscreen action SVGs and zoom pointer icons
    .replace(
      /<svg\b[^>]*class=["'][^"']*(?:highlight-action|crayons-icon|fullscreen)[^"']*["'][^>]*>[\s\S]*?<\/svg>/gi,
      "",
    )
    .replace(
      /<svg\b[^>]*>[\s\S]*?<title>(?:Enter|Exit)\s+fullscreen\s+mode<\/title>[\s\S]*?<\/svg>/gi,
      "",
    )
    .replace(
      /<button\b[^>]*class=["']*(?:highlight-action|fullscreen)[^"']*["'][^>]*>[\s\S]*?<\/button>/gi,
      "",
    );
}

/**
 * Extracts h2/h3 headings from blog HTML and ensures each heading has a unique id
 * for smooth in-page navigation and scroll tracking.
 */
export function extractBlogSections(rawHtml: string): {
  cleanedHtml: string;
  sections: BlogSection[];
} {
  const cleaned = cleanBlogHtml(rawHtml);
  if (!cleaned) {
    return { cleanedHtml: "", sections: [] };
  }

  const sections: BlogSection[] = [
    { id: "post-overview", label: "Overview" },
  ];

  // First count h2 tags
  const h2Count = (cleaned.match(/<h2[\s>]/gi) || []).length;
  // If post has 4 or more h2 tags, only track h2 tags for a focused table of contents.
  // Otherwise track both h2 and h3 tags.
  const tagPattern = h2Count >= 4 ? "h2" : "h2|h3";
  const headingRegex = new RegExp(
    `<(?:${tagPattern})(\\s+[^>]*)?>([\\s\\S]*?)<\\/(?:${tagPattern})>`,
    "gi",
  );

  const idCounts = new Map<string, number>();

  const cleanedHtml = cleaned.replace(
    headingRegex,
    (fullMatch, attrs = "", innerContent = "") => {
      // 1. Check if the heading already has an id attribute
      let id = "";
      const idAttrMatch = attrs.match(/\bid=["']([^"']+)["']/i);
      if (idAttrMatch) {
        id = idAttrMatch[1];
      } else {
        // 2. Check if there's an anchor with name or href inside
        const anchorMatch = innerContent.match(
          /<a\b[^>]*\bname=["']([^"']+)["']/i,
        );
        if (anchorMatch) {
          id = anchorMatch[1];
        } else {
          // 3. Fallback: generate slug from text
          const plainText = innerContent.replace(/<[^>]+>/g, "").trim();
          id =
            plainText
              .toLowerCase()
              .replace(/[^\w\s-]/g, "")
              .replace(/\s+/g, "-")
              .replace(/^-+|-+$/g, "") || `section-${sections.length}`;
        }
      }

      // Ensure unique ID
      let uniqueId = id;
      const count = idCounts.get(id) || 0;
      if (count > 0) {
        uniqueId = `${id}-${count}`;
      }
      idCounts.set(id, count + 1);

      // Extract human-readable label
      const label = innerContent
        .replace(/<[^>]+>/g, "")
        .replace(/\s+/g, " ")
        .trim();

      if (label) {
        sections.push({
          id: uniqueId,
          label: label.length > 55 ? label.slice(0, 52) + "..." : label,
        });
      }

      // Inject id attribute if not already present on heading tag
      const tagName = fullMatch.slice(1, 3).toLowerCase();
      if (!idAttrMatch) {
        const cleanAttrs = attrs.trim();
        return `<${tagName} id="${uniqueId}"${cleanAttrs ? " " + cleanAttrs : ""}>${innerContent}</${tagName}>`;
      }

      return fullMatch;
    },
  );

  return { cleanedHtml, sections };
}
