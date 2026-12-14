import { TrustPage } from "@/components/trust-page";
import { trustPages } from "@/data/trust-pages";
import { trustPageMetadata } from "@/lib/trust-page-metadata";

const page = trustPages[4];

export const metadata = trustPageMetadata(page);

export default function WriteForUsPage() {
  return <TrustPage page={page} />;
}
