<script setup>
import { ref, computed, watch } from "vue";
import ChordCanvas from "src/components/guitar/ChordCanvas.vue";
import chords from "src/utils/chords";

const props = defineProps({});

const LETTERS = "ABCDEFG".split("");
const letter = ref("A");
const minor = ref(true);
const sign = ref([]);
const signOptions = [
  {
    label: "b",
    value: "b",
  },
  {
    label: "#",
    value: "#",
  },
];

const sus = ref([]);
const susOptions = [
  {
    label: "sus2",
    value: "sus2",
  },
  {
    label: "sus4",
    value: "sus4",
  },
  {
    label: "7",
    value: "7",
  },
];

const chordName = computed(() => {
  let val = letter.value;
  if (sign.value != []) {
    val += `-${sign.value}`;
  }
  if (minor.value) {
    val += "-m";
  }
  if (sus.value) {
    val += `-${sus.value}`;
  }
  return val;
});

watch(
  () => sign.value,
  (newVal) => {
    if (newVal.length > 1) sign.value = [newVal[1]];
  }
);

watch(
  () => sus.value,
  (newVal) => {
    if (newVal.length > 1) sus.value = [newVal[1]];
  }
);
</script>
<template>
  <div class="q-ma-md bg-grey-1" style="width: 240px">
    <div class="q-mb-md row q-pa-sm bg-grey-3">
      <q-select
        dense
        borderless
        v-model="letter"
        :options="LETTERS"
        style="width: 30px"
      />
      <q-separator vertical class="q-mr-sm" size="2px" />
      <q-option-group
        v-model="sign"
        :options="signOptions"
        color="black"
        type="checkbox"
        dense
        left-label
        size="xs"
      />
      <q-separator vertical class="q-mx-sm" size="2px" />
      <label class="q-pt-sm q-pr-sm">m</label>
      <q-toggle dense size="xs" v-model="minor" color="black" />
      <q-separator vertical class="q-mx-sm" size="2px" />
      <q-option-group
        v-model="sus"
        :options="susOptions"
        color="black"
        type="checkbox"
        dense
        size="xs"
      />
    </div>
    <div
      class="q-ml-sm"
      v-for="ch in chords[chordName.replaceAll('-', '')]"
      :key="ch.id"
    >
      <chord-canvas
        :name="ch.name"
        :firstFret="ch.firstFret"
        :frets="ch.frets"
        :hasBarre="ch.hasBarre"
        :barreShort="ch.barreShort"
        :points="ch.points"
      />
    </div>
  </div>
</template>
