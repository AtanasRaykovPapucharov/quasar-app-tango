<script setup>
import { useQuasar } from "quasar";
import { ref, watch, computed } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import EssentialLink from "components/EssentialLink.vue";
// import tangoTerms from "src/assets/terms/tango-terms.json";
// import tangoTermsBg from "src/assets/terms/tango-terms-bg.json";
import basicsList from "src/assets/terms/basics.json";
import basicsListBg from "src/assets/terms/basics-bg.json";
import advancedList from "src/assets/terms/advanced.json";
import advancedListBg from "src/assets/terms/advanced-bg.json";
import intermediateList from "src/assets/terms/intermediate.json";
import intermediateListBg from "src/assets/terms/intermediate-bg.json";
import InfoCard from "src/components/InfoCard.vue";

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
const basicTerms = computed(() =>
  !isBg.value ? basicsList.tango_terms : basicsListBg.tango_terms
);
const intermediateTerms = computed(() =>
  !isBg.value ? intermediateList.tango_terms : intermediateListBg.tango_terms
);
const advancedTerms = computed(() =>
  !isBg.value ? advancedList.tango_terms : advancedListBg.tango_terms
);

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

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :class="`q-pt-xl ${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    >
      <div style="width: 95%; position: fixed; top: 0px; z-index: 999">
        <div
          style="
            font-size: 18px;
            font-weight: bolder;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          "
          :class="`row ${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        >
          <div
            class="col shadow-box shadow-4"
            :style="{
              padding: $q.screen.lt.sm ? '2px 0 2px 14px' : '10px 0 12px 14px',
            }"
          >
            <q-icon name="school" size="sm" class="" />
            Argentine Tango
            <q-btn
              v-if="$q.screen.lt.sm"
              flat
              icon="close"
              size="md"
              @click="leftDrawerOpen = !leftDrawerOpen"
            />
          </div>
        </div>
      </div>
      <!-- <q-list dense style="margin-top: 2px">
        <q-item-label header overline :class="`${!$q.dark.isActive ? '' : ''}`">
          Basics
        </q-item-label>
        <EssentialLink
          v-for="link in terms.sort((a, b) => a.term.localeCompare(b.term))"
          v-bind="link"
          :lang="locale"
          :key="link.term"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list> -->
      <q-list dense class="q-mt-xs">
        <!-- <q-item-label header overline :class="`${!$q.dark.isActive ? '' : ''}`">
          Basics
        </q-item-label> -->
        <EssentialLink
          v-for="link in basicTerms.sort((a, b) =>
            a.term.localeCompare(b.term)
          )"
          :key="link.term"
          v-bind="link"
          :lang="locale"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list>
      <hr />
      <q-list dense class="q-mb-md">
        <!-- <q-item-label header overline :class="`${!$q.dark.isActive ? '' : ''}`">
          Intermediate
        </q-item-label> -->

        <EssentialLink
          v-for="link in [...intermediateTerms, ...advancedTerms].sort((a, b) =>
            a.term.localeCompare(b.term)
          )"
          :key="link.term"
          v-bind="link"
          :lang="locale"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list>

      <!-- <q-list dense style="margin-top: 4px">
        <q-item-label header overline :class="`${!$q.dark.isActive ? '' : ''}`">
          Advanced
        </q-item-label>

        <EssentialLink
          v-for="link in advancedTerms.sort((a, b) =>
            a.term.localeCompare(b.term)
          )"
          :key="link.term"
          :lang="locale"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list> -->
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
</style>
