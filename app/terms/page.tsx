import { TrustPage } from "@/components/trust-page";
import { trustPages } from "@/data/trust-pages";
import { trustPageMetadata } from "@/lib/trust-page-metadata";

const page = trustPages[3];

export const metadata = trustPageMetadata(page);

export default function TermsPage() {
  return <TrustPage page={page} />;
}
