/* Blog listing page — commented out for now. Original content preserved below.
 * To restore: uncomment everything below and remove the stub route.
 */

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/")({
  component: () => null,
});

/*
import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import blogPosts from "@/data/blogPosts";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Comfort Pro HVAC" },
      { name: "description", content: "HVAC tips, maintenance guides, and buying advice from the pros." },
      { property: "og:title", content: "Blog — Comfort Pro HVAC" },
      { property: "og:description", content: "HVAC tips, maintenance guides, and buying advice." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  // ... original blog listing page content
}
*/
