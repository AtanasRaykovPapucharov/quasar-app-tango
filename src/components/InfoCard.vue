<script setup>
import locationImg from "src/assets/images/location.png";
const props = defineProps({
  isBg: Boolean,
});
</script>
<template>
  <q-card>
    <q-card-section class="q-pt-none">
      <q-item>
        <q-item-section>
          <q-item-label>
            <div class="q-mb-sm">
              <strong class="q-ml-sm float-right" style="font-size: 12px">
                Quasar Tango v1.0.3
              </strong>
            </div>
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item>
        <q-item-section> {{ new Date().toLocaleDateString() }}</q-item-section>
      </q-item>
      <!-- <hr style="margin: -10px 15px 0 15px" /> -->
      <!-- <q-item>
        <q-item-section>
          <q-item-label>
            <div class="q-mb-sm">А Sofia tango fan project.</div>
            <q-img
              :src="locationImg"
              spinner-color="white"
              :style="{ width: '260px' }"
            />
          </q-item-label>
        </q-item-section>
      </q-item>
      <q-item tag="a" href="https://tangoinsofia.com/lessons.html">
        <q-item-section>
          <q-item-label>
            <div class="q-mb-sm">
              Find a place to practice
              <strong style="font-size: 14px">Tango in Sofia </strong>
              <q-icon name="nightlife" size="xs" />
            </div>
          </q-item-label>
        </q-item-section>
      </q-item> -->
    </q-card-section>

    <!-- <q-card-actions align="right">
        <q-btn flat label="Decline" color="primary" v-close-popup />
        <q-btn flat label="Accept" color="primary" v-close-popup />
      </q-card-actions> -->
  </q-card>
</template>
