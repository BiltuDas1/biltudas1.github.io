import { index, route } from "@react-router/dev/routes";

export default [
  index("pages/homepage.tsx"),
  route("backroom", "pages/backroom/login.tsx"),

  route("api", "routes/graphql.ts"),
];
