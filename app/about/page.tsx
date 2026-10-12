import type { Metadata } from "next";
import { Prose } from "@/components/prose";
import { WithSidebar } from "@/components/sidebar";
import { Card, PageTitle } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <WithSidebar>
      <PageTitle>About</PageTitle>
      <Card className="p-5 sm:p-8">
        <Prose>
          <p>
            Placeholder about text. Introduce yourself here: who you are, what you listen to, and
            how you score albums.
          </p>
          <h2>How scores work</h2>
          <p>
            Placeholder. Every album review gets a score out of 10. A 5 is decent, a 7 is strong,
            and a 10 is reserved for an instant classic.
          </p>
          <h2>Get in touch</h2>
          <p>
            Send promos, questions and hot takes to{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
          </p>
        </Prose>
      </Card>
    </WithSidebar>
  );
}
