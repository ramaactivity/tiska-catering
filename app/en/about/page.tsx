import { TentangPage, pageMetadata } from "@/components/pages/SitePages";

export const metadata = pageMetadata("tentang", "en");
export const revalidate = 3600; // jaring pengaman; simpan di admin memanggil revalidatePath (langsung tampil)

export default function Page() {
  return <TentangPage lang="en" />;
}
