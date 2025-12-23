import { Container } from "@/components/ui/Container";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <Container className="py-12 sm:py-12">
        <main>{children}</main>
      </Container>
      <Footer />
    </>
  );
}
