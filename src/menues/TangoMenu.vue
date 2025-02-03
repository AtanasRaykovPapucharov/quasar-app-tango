<script setup>
import { useQuasar, LocalStorage } from "quasar";
import { ref, onMounted, computed } from "vue";
// import tangoTerms from "src/assets/terms/tango-terms.json";
// import tangoTermsBg from "src/assets/terms/tango-terms-bg.json";
import basicsList from "src/assets/terms/basics.json";
import basicsListBg from "src/assets/terms/basics-bg.json";
import advancedList from "src/assets/terms/advanced.json";
import advancedListBg from "src/assets/terms/advanced-bg.json";
import intermediateList from "src/assets/terms/intermediate.json";
import intermediateListBg from "src/assets/terms/intermediate-bg.json";
import EssentialLink from "src/components/EssentialLink.vue";

const props = defineProps({
  isBg: {
    type: Boolean,
    required: true,
    default: false,
  },
  locale: {
    type: String,
    required: true,
  },
});

const emit = defineEmits(["close"]);
const $q = useQuasar();
const baseMenuOpend = ref(true);

const basicTerms = computed(() =>
  !props?.isBg ? basicsList.tango_terms : basicsListBg.tango_terms
);
const intermediateTerms = computed(() =>
  !props?.isBg ? intermediateList.tango_terms : intermediateListBg.tango_terms
);
const advancedTerms = computed(() =>
  !props?.isBg ? advancedList.tango_terms : advancedListBg.tango_terms
);
</script>
<template>
  <div style="width: 95%; position: fixed; top: 0px; z-index: 999">
    <div
      style="
        font-size: 18px;
        font-weight: bolder;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      "
      :class="`row ${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
    >
      <div
        class="col shadow-box shadow-4"
        :style="{
          padding: $q.screen.lt.sm ? '2px 0 2px 14px' : '10px 0 12px 14px',
        }"
      >
        Argentine Tango
        <q-btn
          v-if="$q.screen.lt.sm"
          flat
          icon="close"
          size="md"
          @click="emit('close')"
        />
      </div>
    </div>
  </div>
  <q-list bordered class="rounded-borders">
    <q-expansion-item class="bg-grey-1" v-model="baseMenuOpend">
      <template v-slot:header>
        <q-item-section avatar>
          <q-avatar icon="school" text-color="black" />
        </q-item-section>

        <q-item-section> Video Lessons </q-item-section>
      </template>

      <q-card>
        <q-card-section>
          <q-list dense class="q-mb-md">
            <EssentialLink
              v-for="link in [
                ...basicTerms,
                ...intermediateTerms,
                ...advancedTerms,
              ].sort((a, b) => a.term.localeCompare(b.term))"
              :key="link.term"
              v-bind="link"
              :lang="locale"
              infotype="tango"
              :class="`${!$q.dark.isActive ? 'bg-white' : 'bg-black'}`"
            />
          </q-list>
        </q-card-section>
      </q-card>
    </q-expansion-item>
  </q-list>
</template>
