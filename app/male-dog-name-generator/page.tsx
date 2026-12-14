import { ToolPage } from "@/components/tool-page";
import { maleToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(maleToolPage);

export default function MaleDogNameGeneratorPage() {
  return <ToolPage page={maleToolPage} />;
}
