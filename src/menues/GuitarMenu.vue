<script setup>
import { useQuasar, LocalStorage } from "quasar";
import { ref, onMounted, computed } from "vue";
import ExtendedTree from "src/components/ExtendedTree.vue";
import { GUITAR_NODES, GUITAR_TOOLS } from "src/utils/tree-nodes";

const props = defineProps({
  isBg: {
    type: Boolean,
    required: true,
    default: false,
  },
  locale: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["close"]);
const $q = useQuasar();
const baseMenuOpened = ref(false);
const toolsMenuOpened = ref(true);
</script>
<template>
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
        Guitar
        <q-btn
          v-if="$q.screen.lt.sm"
          flat
          icon="close"
          size="md"
          @click="emit('close')"
        />
      </div>
    </div>
    <q-list bordered class="rounded-borders">
      <q-expansion-item v-model="baseMenuOpened">
        <template v-slot:header>
          <q-item-section avatar>
            <q-avatar icon="school" text-color="black" />
          </q-item-section>

          <q-item-section> Lessons </q-item-section>
        </template>

        <q-separator />

        <extended-tree infotype="guitar" :nodes="GUITAR_NODES" expandall />
      </q-expansion-item>

      <q-expansion-item v-model="toolsMenuOpened">
        <template v-slot:header>
          <q-item-section avatar>
            <q-avatar icon="build" text-color="black" />
          </q-item-section>

          <q-item-section> Tools </q-item-section>
        </template>

        <q-separator />

        <extended-tree infotype="guitar" :nodes="GUITAR_TOOLS" expandall />
      </q-expansion-item>
    </q-list>
  </div>
</template>
