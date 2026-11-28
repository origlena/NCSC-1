interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Safely serializes Schema.org JSON-LD structured data, escaping `<` characters
 * to prevent script-tag breakout per Next.js security guidelines.
 */
export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
