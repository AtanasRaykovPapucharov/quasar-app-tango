<script setup>
import { ref } from "vue";

defineOptions({
  name: "EssentialLink",
});

const props = defineProps({
  lang: {
    type: String,
    required: true,
  },
  infotype: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: false,
  },
  term: {
    type: String,
    required: false,
  },
  underlined: {
    type: Boolean,
    default: false,
  },
  clickable: {
    type: Boolean,
    default: false,
  },
  root: {
    type: Boolean,
    default: false,
  },
});

// const [firstPart, secondPart] = props?.term.split(/\s*\(/);
const sample = props?.term;
const index = sample?.indexOf("(");
const firstPart = sample?.slice(0, index - 1);
const secondPart = sample?.slice(index);
const hovered = ref(false);

const hoverStyle = {
  textShadow: "0px 1px grey",
  textDecoration: "underline",
};
const regularStyle = {
  color: "black",
};
</script>
<template>
  <q-item
    dense
    tag="a"
    :href="`#/${lang}/${infotype}/${
      !root
        ? term?.split(' ')[0] || label?.toLowerCase().replaceAll(' ', '-')
        : ''
    }`"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <q-item-section>
      <q-item-label
        v-if="!label"
        :style="(hovered && hoverStyle) || regularStyle"
      >
        <strong>{{ firstPart }}</strong> {{ secondPart }}
      </q-item-label>

      <q-item-label v-else>
        {{ label }}
      </q-item-label>
    </q-item-section>
  </q-item>

  <!-- <q-item-label v-if="!label">
      <span
        @mouseenter="hovered = true"
        @mouseleave="hovered = false"
        :style="(hovered && hoverStyle) || regularStyle"
      >
        <strong>{{ firstPart }}</strong>
        {{ secondPart }}
      </span>
    </q-item-label>
    <q-item-label v-else>
      {{ label }}
    </q-item-label> -->
</template>
