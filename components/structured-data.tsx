import type { JsonLdValue } from "@/lib/schema";

type StructuredDataProps = {
  data: JsonLdValue | JsonLdValue[];
};

export function StructuredData({ data }: StructuredDataProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      dangerouslySetInnerHTML={{ __html: json }}
      type="application/ld+json"
    />
  );
}
