<script setup>
import { useQuasar, LocalStorage } from "quasar";
import ChessGame from "src/components/chess/ChessGame.vue";
import ChessPuzzel from "src/components/chess/ChessPuzzel.vue";

const props = defineProps({
  initialFen: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    default: "game",
  },
});

defineOptions({
  name: "ChessPage",
});
</script>
<template>
  <q-page class="flex flex-center">
    <chess-game v-if="type == 'game'" :initialFen="initialFen" />
    <chess-puzzel v-if="type == 'puzzel'" :initialFen="initialFen" />
  </q-page>
</template>
