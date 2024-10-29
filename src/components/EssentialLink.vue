<template>
  <q-item clickable tag="a" :href="'#/' + term.split(' ')[0]">
    <q-item-section>
      <q-item-label>{{ term }}</q-item-label>
      <!-- <q-item-label caption>{{ props.description.what_it_is }}</q-item-label> -->
    </q-item-section>
  </q-item>
</template>

<script setup>
defineOptions({
  name: "EssentialLink",
});

const props = defineProps({
  term: {
    type: String,
    required: true,
  },

  description: {
    type: Object,
    default: () => {},
  },

  video: {
    type: String,
    default: "",
  },
});
</script>
