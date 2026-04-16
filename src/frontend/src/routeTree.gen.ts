import { createRouter } from "@tanstack/react-router";
import { Route as rootRoute } from "./routes/__root";
import { Route as AboutRoute } from "./routes/about";
import { Route as ContactRoute } from "./routes/contact";
import { Route as IndexRoute } from "./routes/index";
import { Route as ProjectsRoute } from "./routes/projects";
import { Route as ServicesRoute } from "./routes/services";

const routeTree = rootRoute.addChildren([
  IndexRoute,
  ProjectsRoute,
  ServicesRoute,
  AboutRoute,
  ContactRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
