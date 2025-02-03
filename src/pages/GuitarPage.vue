<script setup>
import GuitarChords from "src/components/guitar/GuitarChords.vue";

const props = defineProps({
  type: {
    type: String,
    default: "chords",
  },
});
</script>
<template>
  <q-page class="flex flex-center">
    <guitar-chords v-if="type == 'chords'" />
  </q-page>
</template>
