<script setup>
import { useQuasar, LocalStorage } from "quasar";
import { ref, onMounted, watch } from "vue";

const props = defineProps({
  cardObject: {
    type: Object,
    required: true,
  },
});

defineOptions({
  name: "IndexPage",
});

const $q = useQuasar();
const slide = ref(null);

const setInitialSlide = () => {
  if (Array.isArray(props.cardObject.video)) {
    slide.value = props.cardObject.video[0]?.name || null;
  }
};

// Watch for changes in cardObject.video
watch(
  () => props.cardObject.video,
  (newVal) => {
    if (Array.isArray(newVal)) {
      setInitialSlide();
    }
  },
  { immediate: true } // Ensure it runs initially as well
);

// Set slide value on component mount
onMounted(() => {
  setInitialSlide();
});
</script>
<template>
  <q-page class="flex flex-center bg-image">
    <div class="q-pa-md">
      <!-- <pre>{{ LocalStorage.isEmpty() }}</pre> -->
      <q-card
        class="my-card"
        :style="{
          backgroundColor: $q.dark.isActive
            ? 'rgba(0, 0, 0, 0.5)'
            : 'rgba(255, 255, 255, 0.6)',
        }"
      >
        <div v-if="cardObject.video">
          <div
            v-if="Array.isArray(cardObject.video)"
            style="width: 350px; height: 230px"
          >
            <q-carousel
              animated
              v-model="slide"
              infinite
              style="width: 350px; height: 200px"
            >
              <q-carousel-slide
                v-for="(vid, i) in cardObject.video"
                :key="i"
                :name="vid.name"
              >
                <q-video
                  class="absolute-full"
                  loading="lazy"
                  :src="`https://www.youtube.com/embed/${vid.src}?rel=0`"
                  style="width: 350px; height: 200px"
                />
              </q-carousel-slide>
            </q-carousel>

            <div class="row justify-center">
              <q-btn-toggle
                dense
                no-caps
                glossy
                toggle-color="black"
                v-model="slide"
                :options="[
                  ...cardObject.video.map((v) => {
                    return { label: v.name, value: v.name };
                  }),
                ]"
              />
            </div>
          </div>
          <q-video
            v-else
            :src="`https://www.youtube.com/embed/${cardObject.video}?rel=0`"
            style="width: 350px; height: 200px"
          />
        </div>

        <q-card-section>
          <div class="text-h6">{{ cardObject.term }}</div>
        </q-card-section>

        <q-card-section class="q-pt-none">
          <p>{{ cardObject.description.what_it_is }}</p>
          <hr />
          <div
            :class="`tag label tag ${
              !$q.dark.isActive ? 'text-red-9' : 'text-red-3'
            }`"
          >
            <q-icon name="key" /> Key Elements
          </div>
          <p
            v-for="(el, i) in cardObject.description.key_elements"
            :key="i"
            class="q-pl-xs"
          >
            <strong>{{ el.split(":")[0] }}:</strong> {{ el.split(":")[1] }}
          </p>
          <div
            :class="`tag label tag ${
              !$q.dark.isActive ? 'text-red-9' : 'text-red-3'
            }`"
          >
            <q-icon name="supervisor_account" /> Roles
          </div>
          <p class="q-pl-xs">
            <span><strong>Leader: </strong></span
            >{{ cardObject.description.roles["Leader"] }}
          </p>
          <p class="q-pl-xs">
            <span><strong>Follower: </strong></span
            >{{ cardObject.description.roles["Follower"] }}
          </p>
          <hr />
          <p>{{ cardObject.description.importance }}</p>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<style lang="scss" scoped>
.my-card {
  width: 100%;
  max-width: 350px;
}

.bg-image {
  background-image: url("../assets/images/tango-pair-dancers-dance-in-ballroom-2022-09-07-16-01-27-utc-scaled.jpg");
  background-repeat: no-repeat;
}
</style>
