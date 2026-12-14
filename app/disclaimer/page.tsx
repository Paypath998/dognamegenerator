import { TrustPage } from "@/components/trust-page";
import { trustPages } from "@/data/trust-pages";
import { trustPageMetadata } from "@/lib/trust-page-metadata";

const page = trustPages[5];

export const metadata = trustPageMetadata(page);

export default function DisclaimerPage() {
  return <TrustPage page={page} />;
}
