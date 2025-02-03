<script setup>
import ExtendedTree from "src/components/ExtendedTree.vue";
const props = defineProps({});

defineOptions({
  name: "MathPage",
});

const NODES = [
  {
    itemid: 1,
    itemname: "Root 1",
    parentid: null,
    children: [
      {
        itemid: 11,
        itemname: "Node 1.1",
        parentid: 1,
        children: [],
      },
      {
        itemid: 12,
        itemname: "Node 1.2",
        parentid: 1,
        children: [],
        link: "math",
      },
      {
        itemid: 13,
        itemname: "Node 1.3",
        parentid: 1,
        children: [],
      },
    ],
  },
  {
    itemid: 2,
    itemname: "Root 2",
    parentid: null,
    children: [],
  },
  {
    itemid: 3,
    itemname: "Root 3",
    parentid: null,
    children: [],
  },
];

const onTreeUpdated = (ev) => {
  console.log(ev);
};
</script>
<template>
  <q-page class="">
    <div class="row q-pa-xl">MATH PAGE</div>
  </q-page>
</template>
