<script setup>
import { useQuasar } from "quasar";
import { ref, watch } from "vue";
import EssentialLink from "components/EssentialLink.vue";
import basicsList from "src/assets/terms/basics.json";
import advancedList from "src/assets/terms/advanced.json";

defineOptions({
  name: "MainLayout",
});

const $q = useQuasar();
const leftDrawerOpen = ref(true);
const isDark = ref($q.dark.isActive);

watch(isDark, () => {
  $q.dark.toggle();
});

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar style="max-height: 50px" class="bg-black">
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Menu"
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title> Quasar Tango </q-toolbar-title>

        <div>
          <q-toggle
            v-model="isDark"
            color="white"
            :label="
              !$q.dark.isActive ? 'Switch to Dark Mode' : 'Switch to Light Mode'
            "
            left-label
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      :class="`q-pt-xl ${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    >
      <q-btn
        v-if="$q.screen.lt.sm"
        flat
        icon="close"
        size="md"
        style="position: absolute; top: 7px; right: -9px"
        @click="leftDrawerOpen = !leftDrawerOpen"
      />
      <q-list dense style="margin-top: 2px">
        <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Basics
        </q-item-label>

        <EssentialLink
          v-for="link in basicsList.tango_terms"
          :key="link.title"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list>

      <q-list dense>
        <q-item-label
          header
          overline
          :class="`${!$q.dark.isActive ? 'bg-grey-3' : 'bg-grey-7'}`"
        >
          Tango Advanced
        </q-item-label>

        <EssentialLink
          v-for="link in advancedList.tango_terms"
          :key="link.title"
          v-bind="link"
          :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
        />
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
