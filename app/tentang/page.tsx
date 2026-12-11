import { TentangPage, pageMetadata } from "@/components/pages/SitePages";

export const metadata = pageMetadata("tentang", "id");
export const revalidate = 3600; // jaring pengaman; simpan di admin memanggil revalidatePath (langsung tampil)

export default function Page() {
  return <TentangPage lang="id" />;
}
