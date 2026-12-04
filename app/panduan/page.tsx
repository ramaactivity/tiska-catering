import { PanduanIndex, panduanIndexMetadata } from "@/components/pages/Panduan";

export const metadata = panduanIndexMetadata;

// ISR sejam: artikel terjadwal muncul sendiri; cron 00.05 WIB me-revalidate seketika.
export const revalidate = 3600;

export default function Page() {
  return <PanduanIndex />;
}
