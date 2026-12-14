import { ToolPage } from "@/components/tool-page";
import { petToolPage } from "@/data/tool-pages";
import { createToolPageMetadata } from "@/lib/tool-page-metadata";

export const metadata = createToolPageMetadata(petToolPage);

export default function PetNameGeneratorPage() {
  return <ToolPage page={petToolPage} />;
}
