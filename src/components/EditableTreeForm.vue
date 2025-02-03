<script setup>
import { ref, onMounted, computed } from "vue";

const props = defineProps({
  modelValue: {
    type: Object,
  },
});

const emit = defineEmits(["update:inpmodelValueut"]);

const mutableModelValue = computed({
  get: () => props.modelValue,
  set: (newValue) => {
    emit("update:modelValue", newValue);
  },
});

const inputNodeId = ref(null);

onMounted(() => {
  if (props.input) {
    modelValue.value.nodelabel = props.input.nodelabel;
    modelValue.value.nodename = props.input.nodename;
    modelValue.value.parentname = props.input.parentname;
  }
  setTimeout(() => inputNodeId.value?.focus(), 100);
});
</script>

<template>
  <div>
    <q-input
      v-if="modelValue.parentname"
      v-model="mutableModelValue.parentname"
      :label="`Parent ${modelValue.nodelabel}`"
      lazy-rules
      readonly
      type="text"
    />
    <q-input
      ref="inputNodeId"
      v-model="mutableModelValue.nodename"
      :label="modelValue.nodelabel"
      lazy-rules
      type="text"
      class="q-mt-sm"
    />
  </div>
</template>
