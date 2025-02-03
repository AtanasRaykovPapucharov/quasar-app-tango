<script setup>
import { useQuasar, useFormChild, useDialogPluginComponent } from "quasar";
import { ref, reactive, computed, h, defineComponent, useAttrs } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const $q = useQuasar();
const props = defineProps({
  component: [Object, String],
  title: String,
  greedy: {
    type: Boolean,
    default: false,
  },
  validate: Function,
  persistent: {
    type: Boolean,
    default: false,
  },
  ok: {
    type: [Boolean, Object, String],
    default: true,
  },
  cancel: {
    type: [Boolean, Object, String],
    default: true,
  },
  hidebuttons: {
    type: Boolean,
    default: false,
  },
  width: {
    type: String,
    default: () => undefined,
  },
  headerHightString: {
    type: String,
    default: () => undefined,
  },
  scrollComponent: {
    type: Boolean,
    default: true,
  },
  modelValue: null,
  returnData: {
    type: [String, Array],
    default: "modelValue",
  },
});

const emit = defineEmits([
  // REQUIRED; need to specify some events that your
  // component will emit through useDialogPluginComponent()
  ...useDialogPluginComponent.emits,
]);

const attrs = {
  ...useAttrs(),
  ...(props.modelValue && { modelValue: props.modelValue }),
};

const vmodels = reactive({});

if (props.returnData === "all") Object.assign(vmodels, attrs);
else if (Array.isArray(props.returnData))
  Object.assign(
    vmodels,
    [...props.returnData].reduce(
      (acc, curr) => ((acc[curr] = attrs[curr]), acc),
      {}
    )
  );
else Object.assign(vmodels, { [props.returnData]: attrs[props.returnData] });

const form_data = ref({ ...attrs });

for (const key of Object.keys(vmodels)) {
  form_data.value[`onUpdate:${key}`] = (val) => (
    (form_data.value[key] = val), (vmodels[key] = val)
  );
}

const getVmodels = computed(() =>
  props.returnData === "all" || Array.isArray(props.returnData)
    ? JSON.parse(JSON.stringify(vmodels))
    : vmodels[props.returnData]
);

const buttonBinding = (param) => {
  if (!param || typeof param === "boolean") return null;

  if (typeof param === "string") return { label: param };

  if (typeof param === "object") return param;
};

const ext_validator_comp = defineComponent({
  setup() {
    useFormChild({
      validate: props.validate?.bind(null, getVmodels), // Function; Can be async;
      // Should return a Boolean (or a Promise resolving to a Boolean)
    });

    return () => h("div");
  },
});

const onCancel = () => {
  if (typeof form_data.value?.arg?.closeOper === "function")
    form_data.value.arg.closeOper();
  else onDialogCancel();
};

// REQUIRED; must be called inside of setup()
const { dialogRef, onDialogHide, onDialogOK, onDialogCancel } =
  useDialogPluginComponent();
// dialogRef      - Vue ref to be applied to QDialog
// onDialogHide   - Function to be used as handler for @hide on QDialog
// onDialogOK     - Function to call to settle dialog with "ok" outcome
//                    example: onDialogOK() - no payload
//                    example: onDialogOK({ /*.../* }) - with payload
// onDialogCancel - Function to call to settle dialog with "cancel" outcome
</script>
<template>
  <q-dialog ref="dialogRef" :persistent="persistent" no-backdrop-dismiss>
    <q-card class="dialog-crud" :style="{ width: width, minWidth: '360px' }">
      <q-bar
        v-if="title || !persistent"
        class="bg-primary"
        :style="{ height: headerHightString }"
      >
        <span class="text-secondary">{{ title }}</span>
        <q-space />
        <q-btn
          v-if="!persistent"
          dense
          flat
          icon="close"
          class="text-white"
          v-close-popup
        >
          <q-tooltip :delay="500" class="bg-gray">{{ t("close") }}</q-tooltip>
        </q-btn>
      </q-bar>
      <q-form :greedy="!!greedy" @submit="onDialogOK(getVmodels)">
        <q-card-section
          class="scroll"
          :class="{ scroll_card: !scrollComponent }"
        >
          <component
            v-if="typeof component === 'object' || component instanceof Object"
            :is="component"
            :class="{ scroll_component: scrollComponent }"
            @submit="onDialogOK(getVmodels)"
            v-bind="form_data"
          />

          <div v-else>{{ component }}</div>
        </q-card-section>
        <component :is="ext_validator_comp" v-if="validate" />
        <q-card-actions v-if="!hidebuttons && (cancel || ok)" align="right">
          <q-btn
            v-if="cancel"
            :label="!ok ? 'Close' : 'Cancel'"
            v-bind="buttonBinding(cancel)"
            @click="onCancel"
          />
          <q-btn
            v-if="ok"
            v-bind="buttonBinding(ok)"
            type="submit"
            label="OK"
          />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<i18n locale="en-US">
{
  "close": "Close",
}
</i18n>

<i18n locale="bg">
{
   "close": "Затвори",
}
</i18n>

<style lang="css" scoped>
.dialog-crud {
  width: 40rem;
  max-width: 90vw !important;
}

.scroll_card {
  max-height: min(100vh - 135px, 55rem);
}

.scroll_component {
  max-height: min(100vh - 170px, 30rem);
}

.scroll_component :deep(div) {
  max-height: inherit;
}
</style>
