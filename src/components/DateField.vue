<template>
  <q-input
    v-model="dateVal"
    :mask="defDispDateMask"
    :shadow-text="defDispDateFormat.substring(dateVal?.length || 0)"
    lazy-rules
    :rules="[(val) => !val || validateDate(val) || 'Invalid date', ...rules]"
    style="width: 8rem"
    @focus="isTyping = true"
    @blur="isTyping = false"
  >
    <template v-slot:prepend>
      <q-icon name="event" class="cursor-pointer">
        <q-popup-proxy
          cover
          transition-show="scale"
          transition-hide="scale"
          ref="datePopup"
        >
          <q-date
            :modelValue="dateVal"
            @update:modelValue="(dateVal = $event), datePopup.hide()"
            today-btn
            :mask="defDispDateFormat"
            :disable="readonly"
            :options="options"
          >
            <div class="row items-center justify-end">
              <q-btn v-close-popup="1" label="Close" color="primary" flat />
            </div>
          </q-date>
        </q-popup-proxy>
      </q-icon>
    </template>
  </q-input>
</template>

<script setup>
import { ref, watch } from "vue";
import { date } from "quasar";

const props = defineProps({
  modelValue: String,
  rules: { type: Array, default: () => [] },
  readonly: { type: Boolean, default: false },
  options: [Function, Array],
});
const emit = defineEmits(["update:modelValue"]);

const defDispDate = process.env.DEF_DATE_FORMAT;

const defDispDateFormat = defDispDate.format;
const defDispDateMask = defDispDate.mask;

const dateVal = ref(null);
const isTyping = ref(false);
const datePopup = ref(null);

const validateDate = (val) => val?.length == 10 && date.isValid(val);

watch(
  () => props.modelValue,
  (modelValue) => {
    if (isTyping.value && !date.isValid(modelValue)) return;

    dateVal.value = date.isValid(modelValue)
      ? date.formatDate(modelValue, defDispDateFormat)
      : null;
  },
  { immediate: true }
);

watch(dateVal, (currVal, oldVal) => {
  emit(
    "update:modelValue",
    validateDate(currVal) ? date.formatDate(currVal, "YYYY-MM-DD") : null
  );
});
</script>
