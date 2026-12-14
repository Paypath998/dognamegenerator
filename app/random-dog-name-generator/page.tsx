import { ToolPage } from "@/components/tool-page";
import { randomToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(randomToolPage);

export default function RandomDogNameGeneratorPage() {
  return <ToolPage page={randomToolPage} />;
}
