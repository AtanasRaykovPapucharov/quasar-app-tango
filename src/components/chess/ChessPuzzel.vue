<script setup>
import { ref, onMounted, watch } from "vue";
import { Chess } from "chess.js";
import { getFens } from "src/utils/fens";
import "gchessboard";

defineOptions({
  name: "ChessPuzzel",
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
const orientation = ref("white");
const turn = ref("white");

function getFenInfo(fen) {
  const figuresInfo = fen.split(" ");
  const boardInfo = figuresInfo[0].split("/");
  const color = figuresInfo[1] !== "b" ? "white" : "black";

  return {
    orientation: color,
    turn: color,
    boardInfo,
    fenInfo: figuresInfo,
  };
}

function setBoard(fen) {
  game.value = new Chess(fen);
  const f = getFenInfo(fen);

  const fenInfo = f.fenInfo;
  const boardInfo = f.boardInfo;

  orientation.value = f.orientation;
  turn.value = f.turn;

  // console.log(fenInfo);
  // console.log(boardInfo);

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

    const move = game.value.move({
      from: e.detail.from,
      to: e.detail.to,
    });
    if (move === null) e.preventDefault();
  });

  board.value?.addEventListener("movefinished", (e) => {
    if (!game.value.isGameOver()) {
      board.value.turn = game.value.turn() === "w" ? "white" : "black";
    } else {
      setTimeout(() => {
        board.value.orientation = game.value.turn() === "b" ? "white" : "black";
        alert(`GAME OVER! ${board.value.turn} WON!`);
      }, 1);
    }
  });
}

onMounted(() => {
  fen.value = props?.initialFen;
  setBoard(fen.value);
});

watch(
  () => props.initialFen,
  (fen) => {
    if (fen) setBoard(fen);
  },
  {
    deep: true,
    immediate: true,
  }
);
</script>
<template>
  <q-page class="flex flex-center">
    <div class="row q-pa-xs bg-grey-2">
      <div
        class="col"
        :style="{
          width: '480px',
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
    </div>
  </q-page>
</template>

<style lang="scss" scoped></style>
