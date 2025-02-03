<script setup>
import { date, useQuasar } from "quasar";
import { ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import DateField from "src/components/DateField.vue";
// import dialogError from "src/components/dialogs/dialogError";

const props = defineProps({
  modelValue: Object,
  readOnly: { type: Boolean, default: false },
});
const { t } = useI18n();

const $q = useQuasar();
const emit = defineEmits(["update:modelValue"]);
const options = [
  "today",
  "yesterday",
  "this week",
  "last week",
  "this month",
  "last month",
  "this year",
  "last year",
];
const selectRange = ref(null);
const rangeVal = ref({
  dateFrom: props.modelValue?.dateFrom,
  dateTo: props.modelValue?.dateTo,
});

const optionsFrom = (d) => {
  if (rangeVal.value?.dateTo) {
    return new Date(d).getTime() <= new Date(rangeVal.value.dateTo).getTime();
  }
  return true;
};

const optionsTo = (d) => {
  if (rangeVal.value?.dateFrom) {
    return new Date(d).getTime() >= new Date(rangeVal.value.dateFrom).getTime();
  }
  return true;
};

watch(selectRange, (newVal) => {
  const today = new Date();
  let from, to;

  switch (newVal) {
    case "yesterday":
      let yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      from = yesterday;
      to = yesterday;
      break;
    case "this week":
      from = date.subtractFromDate(today, {
        days: date.getDayOfWeek(today) - 1,
      });
      to = date.addToDate(from, { days: 6 });
      break;
    case "last week":
      from = date.subtractFromDate(today, {
        days: date.getDayOfWeek(today) + 6,
      });
      to = date.addToDate(from, { days: 6 });
      break;
    case "this month":
      from = new Date(today.getFullYear(), today.getMonth(), 1);
      to = date.addToDate(from, { days: date.daysInMonth(today) - 1 });
      break;
    case "last month":
      from = new Date(today.getFullYear(), today.getMonth() - 1, 1);
      to = new Date(today.getFullYear(), today.getMonth(), 0);
      break;
    case "this year":
      from = new Date(today.getFullYear(), 0, 1);
      to = new Date(today.getFullYear(), 11, 31);
      break;
    case "last year":
      from = new Date(today.getFullYear() - 1, 0, 1);
      to = new Date(today.getFullYear() - 1, 11, 31);
      break;

    case "today":
      from = today;
      to = today;
      break;

    default:
      return;
  }

  const defDispDateFormat = process.env.DEF_DATE_FORMAT.format;

  rangeVal.value = {
    dateFrom: date.formatDate(from, defDispDateFormat),
    dateTo: date.formatDate(to, defDispDateFormat),
  };
});

watch(
  rangeVal,
  (newVal, oldVal) => {
    if (newVal.dateFrom > newVal.dateTo) {
      selectRange.value = null;
      rangeVal.value = {
        dateFrom: null,
        dateTo: null,
      };
      alert("Date 'From' cannot be after date 'To'");
      // $q.dialog({
      //   component: dialogError,
      //   componentProps: {
      //     message: "Date 'From' cannot be after date 'To'",
      //   },
      // });
    }
    emit("update:modelValue", rangeVal.value);
  },
  { deep: true }
);

// watch(
//   () => props.modelValue,
//   (newVal, oldVal) => {
//     rangeVal.value = { ...newVal };
//   },
//   { deep: true }
// );

// watch(
//   rangeVal,
//   (newVal, oldVal) => {
//     emit("update:modelValue", rangeVal.value);
//     if (newVal.dateFrom == oldVal.dateFrom || newVal.dateTo == oldVal.dateTo) {
//       // selectRange.value = null;

//       if (newVal.dateFrom > newVal.dateTo) {
//         $q.dialog({
//           component: dialogError,
//           componentProps: {
//             message: "Date 'From' cannot be after date 'To'",
//           },
//         }).onCancel(() => {
//           rangeVal.value.dateFrom = oldVal.dateFrom;
//           rangeVal.value.dateTo = oldVal.dateTo;
//         });
//       }
//     }
//   },
//   { deep: true }
// );

const onItemClick = (ev) => {
  selectRange.value = ev.target?.innerText;
};
</script>

<template>
  <div class="row q-gutter-xs" style="border-radius: 5px; max-width: 430px">
    <date-field
      v-model="rangeVal.dateFrom"
      label="From"
      :readonly="readOnly"
      :options="optionsFrom"
      class="col-5 col-md-3 q-mr-xs"
    />
    <date-field
      v-model="rangeVal.dateTo"
      label="To"
      :readonly="readOnly"
      :options="optionsTo"
      class="col col-md-3 q-mr-xs"
    />

    <!-- <q-select
      outlined
      options-dense
      label="Select Period"
      v-model="selectRange"
      :options="options"
      class="col-10 col-md"
    /> -->

    <q-btn-dropdown
      color="primary"
      label="Select Period"
      class="col-12 col-md"
      style="max-width: 150px"
    >
      <q-list>
        <q-item
          v-for="(opt, i) in options"
          :key="i"
          clickable
          dense
          v-close-popup
          @click="onItemClick"
        >
          <q-item-section>
            <q-item-label>{{ opt }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-btn-dropdown>
  </div>
</template>
