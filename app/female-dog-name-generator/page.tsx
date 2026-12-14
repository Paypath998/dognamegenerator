import { ToolPage } from "@/components/tool-page";
import { femaleToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(femaleToolPage);

export default function FemaleDogNameGeneratorPage() {
  return <ToolPage page={femaleToolPage} />;
}
