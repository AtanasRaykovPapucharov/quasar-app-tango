// import basicsList from "src/assets/terms/basics.json";
// import intermediateList from "src/assets/terms/intermediate.json";
// import advancedList from "src/assets/terms/advanced.json";
import tangoTerms from "src/assets/terms/tango-terms.json";

const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: tangoTerms.tango_terms.map((cardObject) => ({
      path: `/${cardObject.term.split(" ")[0]}`,
      component: () => import("pages/IndexPage.vue"),
      props: { cardObject },
    })),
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
