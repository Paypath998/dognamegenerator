import { ToolPage } from "@/components/tool-page";
import { puppyToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(puppyToolPage);

export default function PuppyNameGeneratorPage() {
  return <ToolPage page={puppyToolPage} />;
}
