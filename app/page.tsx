import { PostGrid } from "@/components/post-card";
import { WithSidebar } from "@/components/sidebar";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  return (
    <WithSidebar>
      <PostGrid posts={getAllPosts().slice(0, 12)} />
    </WithSidebar>
  );
}
