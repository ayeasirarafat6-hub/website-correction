import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/site/pages/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | QMEP Electromechanical and Interior Works LLC — Dubai" },
      { name: "description", content: "Contact QMEP in Deira, Dubai (Tel: +971 4 229 7339, Mobile: +971 58 5933214, Email: info@qmep.ae) for MEP contracting, O&M and AMC quotations." },
      { property: "og:title", content: "Contact QMEP — Dubai, UAE" },
      { property: "og:description", content: "Hor Al Anz, Deira, Dubai, UAE · info@qmep.ae · Request a quotation today." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return <ContactPage />;
}
