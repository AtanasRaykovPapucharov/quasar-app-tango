<script setup>
import { ref, onMounted, watch } from "vue";
import { Chess } from "chess.js";
import { getFens } from "src/utils/fens";
import "gchessboard";

defineOptions({
  name: "ChessGame",
});

const props = defineProps({
  initialFen: {
    type: String,
    required: true,
    default: () => getFens().start,
  },
});

const game = ref(null);
const board = ref(null);
const fen = ref(null);
const moves = ref([]);
const movesWhite = ref([]);
const movesBlack = ref([]);
const orientation = ref("white");
const turn = ref("white");

onMounted(() => {
  fen.value = props?.initialFen;
  game.value = new Chess(fen.value);

  const fenInfo = fen.value.split(" ");
  const boardInfo = fenInfo[0].split("/");

  orientation.value = fenInfo[1] !== "b" ? "white" : "black";
  turn.value = fenInfo[1] !== "b" ? "white" : "black";

  console.log(fenInfo);
  console.log(boardInfo);

  board.value?.addEventListener("movestart", (e) => {
    console.log(
      `Move started: ${e.detail.from}, ${e.detail.piece.color} ${e.detail.piece.pieceType}`
    );
    e.detail.setTargets(
      // This produces a list like ["e3", "e5"]
      game.value
        .moves({ square: e.detail.from, verbose: true })
        .map((m) => m.to)
    );
  });

  board.value?.addEventListener("moveend", (e) => {
    console.log(
      `Move ending: ${e.detail.from} -> ${e.detail.to}, ${e.detail.piece.color} ${e.detail.piece.pieceType}`
    );
    moves.value = [...moves.value, `${e.detail.from} -> ${e.detail.to}`];
    orientation.value = e.detail.piece.color == "white" ? "black" : "white";
    if (e.detail.piece.color == "white") {
      movesWhite.value = [
        ...movesWhite.value,
        `${e.detail.from} --> ${e.detail.to}`,
      ];
    } else {
      movesBlack.value = [
        ...movesBlack.value,
        `${e.detail.from} --> ${e.detail.to}`,
      ];
    }
    const move = game.value.move({
      from: e.detail.from,
      to: e.detail.to,
    });
    if (move === null) e.preventDefault();
  });

  board.value?.addEventListener("movefinished", (e) => {
    fen.value = game.value.fen();
    // alert(e.detail.to)

    if (!game.value.isGameOver()) {
      board.value.turn = game.value.turn() === "w" ? "white" : "black";
    } else {
      setTimeout(() => {
        board.value.orientation = game.value.turn() === "w" ? "white" : "black";
        alert(`GAME OVER! ${board.value.turn} WON!`);
      }, 1);
    }
  });
});
</script>
<template>
  <q-page class="flex flex-center">
    <div class="row q-pa-xs bg-grey-2">
      <div
        class="col"
        :style="{
          width: '560px',
        }"
      >
        <g-chess-board
          ref="board"
          interactive
          :fen="fen"
          :orientation="orientation"
          :turn="turn"
        />
      </div>
      <div class="col-1 q-mx-md">
        <div class="color bg-white text-white">...</div>
        <div class="q-pl-xs" v-for="(move, i) in movesWhite" :key="i">
          {{ move }}
        </div>
      </div>
      <div class="col-1">
        <div class="color bg-black">...</div>
        <div class="q-pl-xs" v-for="(m, j) in movesBlack" :key="j">
          {{ m }}
        </div>
      </div>
    </div>
  </q-page>
</template>

<style lang="scss" scoped>
.color {
  border: 1px solid grey;
  margin-bottom: 5px;
}
</style>
