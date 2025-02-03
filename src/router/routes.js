// import basicsList from "src/assets/terms/basics.json";
// import intermediateList from "src/assets/terms/intermediate.json";
// import advancedList from "src/assets/terms/advanced.json";
import tangoTerms from "src/assets/terms/tango-terms.json";
import tangoTermsBg from "src/assets/terms/tango-terms-bg.json";
import { getFens } from "src/utils/fens";

const routes = [
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: tangoTerms.tango_terms.map((cardObject) => ({
      path: `/en/tango/${cardObject.term.split(" ")[0]}`,
      component: () => import("pages/IndexPage.vue"),
      props: { cardObject },
    })),
    redirect: "/en/tango/Abrazo",
  },
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: tangoTermsBg.tango_terms.map((cardObject) => ({
      path: `/bg/tango/${cardObject.term.split(" ")[0]}`,
      component: () => import("pages/IndexPage.vue"),
      props: { cardObject },
    })),
  },
  {
    path: "/",
    component: () => import("layouts/MainLayout.vue"),
    children: [
      {
        path: `/en/chess`,
        component: () => import("pages/ChessPage.vue"),
        props: {
          initialFen: getFens().start,
        },
      },
      {
        path: `/en/chess/one-move-mat`,
        component: () => import("pages/ChessPage.vue"),
        props: {
          initialFen: getFens().onemove[1],
          type: "puzzel",
        },
      },
      {
        path: `/en/math`,
        component: () => import("pages/MathPage.vue"),
        props: {},
      },
      {
        path: `/en/web`,
        component: () => import("pages/WebPage.vue"),
        props: {},
      },
      {
        path: `/en/guitar`,
        component: () => import("pages/GuitarPage.vue"),
        props: {},
      },
      {
        path: `/en/guitar/chords`,
        component: () => import("pages/GuitarPage.vue"),
        props: {
          type: "chords",
        },
      },
    ],
  },
  {
    path: "/en",
    redirect: "/en/tango",
  },
  {
    path: "/bg",
    redirect: "/bg/tango",
  },
  {
    path: "/en/tango",
    redirect: "/en/tango/Abrazo",
  },
  {
    path: "/bg/tango",
    redirect: "/bg/tango/Abrazo",
  },
  {
    path: "/bg/tango",
    redirect: "/bg/tango/Abrazo",
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: "/:catchAll(.*)*",
    component: () => import("pages/ErrorNotFound.vue"),
  },
];

export default routes;
