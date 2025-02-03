// import basicsList from "src/assets/terms/basics.json";
// import intermediateList from "src/assets/terms/intermediate.json";
// import advancedList from "src/assets/terms/advanced.json";
import tangoTerms from "src/assets/terms/tango-terms.json";
import tangoTermsBg from "src/assets/terms/tango-terms-bg.json";

const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: tangoTerms.tango_terms.map((cardObject) => ({
      path: `/en/${cardObject.term.split(" ")[0]}`,
      component: () => import("pages/IndexPage.vue"),
      props: { cardObject },
    })),
    redirect: "/en/Abrazo",
  },
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: tangoTermsBg.tango_terms.map((cardObject) => ({
      path: `/bg/${cardObject.term.split(" ")[0]}`,
      component: () => import("pages/IndexPage.vue"),
      props: { cardObject },
    })),
  },
  {
    path: "/en",
    redirect: "/en/Abrazo",
  },
  {
    path: "/bg",
    redirect: "/bg/Abrazo",
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
