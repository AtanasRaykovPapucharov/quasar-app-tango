<script setup>
import { useQuasar } from "quasar";
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";

import EssentialLink from "src/components/EssentialLink.vue";
import InfoCard from "src/components/InfoCard.vue";
import TangoMenu from "src/menues/TangoMenu.vue";
import MathMenu from "src/menues/MathMenu.vue";
import ChessMenu from "src/menues/ChessMenu.vue";
import WebMenu from "src/menues/WebMenu.vue";
import GuitarMenu from "src/menues/GuitarMenu.vue";

defineOptions({
  name: "MainLayout",
});

const $q = useQuasar();
const $router = useRouter();
const { locale } = useI18n();
const leftDrawerOpen = ref(true);
const infoOpened = ref(false);
const isDark = ref($q.dark.isActive);
const isBg = ref(false);
const menuOpened = ref(false);

watch(isDark, () => {
  $q.dark.toggle();
});
watch(isBg, (isBg) => {
  locale.value = !isBg ? "en" : "bg";
  let path = $router.currentRoute.value.path;
  path = path.replace(/\/([^\/]+)\//, `/${locale.value}/`);
  $router.push(path).catch((err) => {
    if (err.name !== "NavigationDuplicated") {
      console.error(err);
    }
  });
});

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function openInfo() {
  infoOpened.value = true;
}
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar style="height: 20px" class="bg-black">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title> Quasar Tango </q-toolbar-title>

        <div v-if="!$q.screen.lt.sm" class="flex flex-center">
          <EssentialLink root label="tango" :lang="locale" infotype="tango" />
          <EssentialLink root label="guitar" :lang="locale" infotype="guitar" />
          <EssentialLink root label="chess" :lang="locale" infotype="chess" />
          <EssentialLink root label="math" :lang="locale" infotype="math" />
          <EssentialLink root label="web" :lang="locale" infotype="web" />
        </div>
        <q-btn
          v-else
          flat
          dense
          round
          icon="list"
          @click="menuOpened = !menuOpened"
        />
        <q-separator
          :class="!$q.screen.lt.sm ? 'q-mr-sm' : 'q-mx-sm'"
          vertical
          size="1px"
          color="white"
        />
        <q-btn round dense size="md" @click="isBg = !isBg">{{
          !isBg ? "BG" : "EN"
        }}</q-btn>
        <q-btn
          round
          dense
          size="md"
          color="black"
          icon="info"
          class="q-mr-sm"
          @click="openInfo"
        />
        <q-toggle dense v-model="isDark" color="white" />
      </q-toolbar>
    </q-header>

    <div v-if="$q.screen.lt.sm && menuOpened" class="q-mt-xl row mobile-menu">
      <EssentialLink root label="tango" :lang="locale" infotype="tango" />
      <EssentialLink root label="guitar" :lang="locale" infotype="guitar" />
      <EssentialLink root label="chess" :lang="locale" infotype="chess" />
      <EssentialLink root label="math" :lang="locale" typinfotypee="math" />
      <EssentialLink root label="web" :lang="locale" infotype="web" />
    </div>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :class="`q-pt-xl ${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    >
      <tango-menu
        v-if="$router.currentRoute.value.path.includes('/tango')"
        :is-bg="isBg"
        :locale="locale"
        @close="toggleLeftDrawer"
      />
      <chess-menu
        v-if="$router.currentRoute.value.path.includes('/chess')"
        :is-bg="isBg"
        :locale="locale"
        @close="toggleLeftDrawer"
      />
      <guitar-menu
        v-if="$router.currentRoute.value.path.includes('/guitar')"
        :is-bg="isBg"
        :locale="locale"
        @close="toggleLeftDrawer"
      />
      <web-menu
        v-if="$router.currentRoute.value.path.includes('/web')"
        :is-bg="isBg"
        :locale="locale"
        @close="toggleLeftDrawer"
      />
      <math-menu
        v-if="$router.currentRoute.value.path.includes('/math')"
        :is-bg="isBg"
        :locale="locale"
        @close="toggleLeftDrawer"
      />
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>

  <q-dialog
    v-model="infoOpened"
    transition-show="rotate"
    transition-hide="rotate"
  >
    <info-card />
  </q-dialog>
</template>

<style>
*::-webkit-scrollbar {
  width: 12px;
  height: 16px;
}

*::-webkit-scrollbar-thumb {
  background: rgba(195, 195, 199, 0.8);
  border-radius: 12px;
  box-shadow: inset 2px 2px 2px hsla(0, 0%, 100%, 0.25),
    inset -2px -2px 2px rgba(0, 0, 0, 0.25);
}

*::-webkit-scrollbar-track {
  background: rgb(238, 238, 238);
}

.mobile-menu {
  max-height: 80px;
}
</style>
