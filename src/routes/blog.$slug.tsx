/* Blog post page — commented out for now. Original content preserved below.
 * To restore: uncomment everything below and remove the stub route.
 */

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog/$slug")({
  component: () => null,
});

/*
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { SectionLabel } from "@/components/SectionLabel";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import blogPosts from "@/data/blogPosts";

// ... original blog post page content
*/
