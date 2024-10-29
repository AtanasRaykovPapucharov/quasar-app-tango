import basicsList from "src/assets/terms/basics.json";
import advancedList from "src/assets/terms/advanced.json";

const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [...basicsList.tango_terms, ...advancedList.tango_terms].map(
      (cardObject) => ({
        path: `/${cardObject.term.split(" ")[0]}`,
        component: () => import("pages/IndexPage.vue"),
        props: { cardObject },
      })
    ),
    redirect: "/Abrazo",
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
