<script setup>
import { useQuasar } from "quasar";
import { ref, watch } from "vue";
import EssentialLink from "components/EssentialLink.vue";
import tangoTerms from "src/assets/terms/tango-terms.json";
import locationImg from "src/assets/images/location.png";
// import basicsList from "src/assets/terms/basics.json";
// import intermediateList from "src/assets/terms/intermediate.json";
// import advancedList from "src/assets/terms/advanced.json";

defineOptions({
  name: "MainLayout",
});

const $q = useQuasar();
const leftDrawerOpen = ref(true);
const infoOpened = ref(false);
const isDark = ref($q.dark.isActive);

watch(isDark, () => {
  $q.dark.toggle();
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
        <div class="q-mr-sm">
          <q-toggle dense v-model="isDark" color="white" />
        </div>
        <!-- <q-btn
          class="q-ml-md"
          dense
          round
          color="black"
          icon="info"
          @click="openInfo"
        /> -->
        <!-- <iframe
          src="https://play.argentinetangoradio.com"
          style="width: 50px; height: 60px; margin-top: -10px"
          scrolling="no"
          frameborder="no"
        /> -->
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
            <!-- <span style="font-size: 10px">{{
              tangoTerms.tango_terms.length
            }}</span> -->
            <q-icon name="school" size="sm" class="" />
            Argentine Tango
            <q-btn
              v-if="$q.screen.lt.sm"
              flat
              icon="close"
              size="md"
              @click="leftDrawerOpen = !leftDrawerOpen"
              style="width: 20px; margin-left: 58px; margin-top: -2px"
            />
          </div>
        </div>
      </div>
      <q-list dense style="margin-top: 2px">
        <!-- <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Basic
        </q-item-label> -->
        <EssentialLink
          v-for="link in tangoTerms.tango_terms.sort((a, b) =>
            a.term.localeCompare(b.term)
          )"
          :key="link.term"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list>

      <!-- <q-list dense style="margin-top: 2px">
        <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Basic
        </q-item-label>
        <hr />

        <EssentialLink
          v-for="link in basicsList.tango_terms"
          :key="link.title"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list> -->

      <!-- <q-list dense>
        <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Intermediate
        </q-item-label>
        <hr />

        <EssentialLink
          v-for="link in intermediateList.tango_terms"
          :key="link.title"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list> -->

      <!-- <q-list dense style="margin-top: 4px">
        <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Advanced
        </q-item-label>
        <hr />

        <EssentialLink
          v-for="link in advancedList.tango_terms"
          :key="link.title"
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
    <q-card>
      <q-card-section class="q-pt-none">
        <q-item clickable tag="a" href="https://tangoinsofia.com/lessons.html">
          <q-item-section>
            <q-item-label>
              <div class="q-mb-sm">
                <q-icon name="school" size="sm" />
                <q-icon name="nightlife" size="sm" class="q-ml-xs" />
                <strong class="q-ml-sm" style="font-size: 16px"
                  >Tango in Sofia</strong
                >
              </div>
              <q-img
                :src="locationImg"
                spinner-color="white"
                :style="{ width: '260px' }"
              />
            </q-item-label>
          </q-item-section>
        </q-item>
      </q-card-section>

      <!-- <q-card-actions align="right">
        <q-btn flat label="Decline" color="primary" v-close-popup />
        <q-btn flat label="Accept" color="primary" v-close-popup />
      </q-card-actions> -->
    </q-card>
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
