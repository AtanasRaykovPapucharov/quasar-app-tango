<script setup>
import { useQuasar, LocalStorage } from "quasar";
import { ref, onMounted, computed } from "vue";
import EssentialLink from "src/components/EssentialLink.vue";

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
const baseMenuOpend = ref(true);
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
        <!-- <q-icon name="school" size="sm" class="" /> -->
        Chess
        <q-btn
          v-if="$q.screen.lt.sm"
          flat
          icon="close"
          size="md"
          @click="emit('close')"
        />
      </div>
    </div>
  </div>
  <q-list dense class="q-mb-md q-mt-sm">
    <EssentialLink
      root
      label="Play Against Myself"
      :lang="locale"
      infotype="chess"
      :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    />
    <EssentialLink
      label="One Move Mat"
      :lang="locale"
      infotype="chess"
      :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    />
  </q-list>
</template>
