import { PostGrid } from "@/components/post-card";
import { Container } from "@/components/ui";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  return (
    <Container>
      <PostGrid posts={getAllPosts()} />
    </Container>
  );
}
