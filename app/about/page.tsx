import type { Metadata } from "next";
import { Prose } from "@/components/prose";
import { Card, Container, PageTitle } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container narrow>
      <PageTitle>About</PageTitle>
      <Card className="p-5 sm:p-8">
        <Prose>
          <p>
            Placeholder about text. Introduce yourself here: who you are, what you listen to, and
            how you score albums.
          </p>
          <h2>Get in touch</h2>
          <p>
            Send promos, questions and hot takes to{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
          </p>
        </Prose>
      </Card>
    </Container>
  );
}
