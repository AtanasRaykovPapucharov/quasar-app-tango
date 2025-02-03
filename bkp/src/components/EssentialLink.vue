<script setup>
defineOptions({
  name: "EssentialLink",
});

const props = defineProps({
  term: {
    type: String,
    required: true,
  },
  lang: {
    type: String,
    required: true,
  },
});

// const [firstPart, secondPart] = props?.term.split(/\s*\(/);
const sample = props?.term;
const index = sample.indexOf("(");
const firstPart = sample.slice(0, index - 1);
const secondPart = sample.slice(index);
</script>
<template>
  <q-item clickable tag="a" :href="`#/${lang}/${term.split(' ')[0]}`">
    <q-item-section>
      <q-item-label
        ><strong>{{ firstPart }}</strong> {{ secondPart }}</q-item-label
      >
    </q-item-section>
  </q-item>
</template>
