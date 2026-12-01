import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("research", "routes/research.tsx"),
  route("publications", "routes/publications.tsx"),
  route("teaching", "routes/teaching.tsx"),
  route("service", "routes/service.tsx"),

  // Addresses used by earlier versions of the site.
  route("paper", "routes/redirect.tsx", { id: "redirect-paper" }),
  route("project", "routes/redirect.tsx", { id: "redirect-project" }),
  route("blog", "routes/redirect.tsx", { id: "redirect-blog" }),

  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
