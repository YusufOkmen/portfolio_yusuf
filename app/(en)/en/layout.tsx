import { Shell, metadataFor } from "../../../components/shell";
import { en } from "../../../content/en";

export { viewport } from "../../../components/shell";
export const metadata = metadataFor(en);

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
