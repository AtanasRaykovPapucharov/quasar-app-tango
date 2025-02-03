<script setup>
import { useQuasar } from "quasar";
import { computed, onMounted, ref, watch, reactive } from "vue";
import { useI18n } from "vue-i18n";
import useTree from "src/composables/useTree";
import ExtendedDialog from "src/components/ExtendedDialog.vue";
import AddEditDelete from "src/components/AddEditDelete.vue";
import EditableTreeForm from "src/components/EditableTreeForm.vue";
import EssentialLink from "src/components/EssentialLink.vue";

const props = defineProps({
  infotype: {
    type: String,
    default: "tango",
  },
  nodes: {
    type: Array,
    default: () => [],
  },
  nodename: {
    type: String,
    default: "Node",
  },
  itemid: {
    type: String,
    default: "itemid",
  },
  itemname: {
    type: String,
    default: "itemname",
  },
  parentid: {
    type: String,
    default: "parentid",
  },
  tickstrategy: {
    type: String,
    default: "none",
  },
  searchable: {
    type: Boolean,
    default: false,
  },
  selectable: {
    type: Boolean,
    default: false,
  },
  editable: {
    type: Boolean,
    default: false,
  },
  expandall: {
    type: Boolean,
    default: false,
  },
  bgcolor: {
    type: String,
    default: "backgroundsecondary",
  },
  mask: String,
});

const { locale } = useI18n();
const $q = useQuasar();
const emit = defineEmits(["update:tree"]);
const tree = ref(null);
const input = ref(null);
const searchstr = ref(null);
const selected = ref(null);
const allNodes = ref([]);
const expanded = ref([]);
const ticked = ref([]);
const selectall = ref(false);

const {
  TICK_STRATEGIES,
  treeDbtoJson,
  allNodesIds,
  findCurrNode,
  tickChildren,
  tickParents,
  tickBranch,
  untickChildren,
  untickParents,
  untickBranch,
  isValidNodeName,
} = useTree(props?.itemid, props?.parentid);

const strategy = computed(() => {
  switch (props?.tickstrategy) {
    case TICK_STRATEGIES.STRICT_LEAF:
      return TICK_STRATEGIES.STRICT;
    case TICK_STRATEGIES.LEAF_MUTUAL:
      return TICK_STRATEGIES.STRICT;
    default:
      return props?.tickstrategy;
  }
});

const dispNodes = computed(() => {
  const filtered = (nodes) =>
    nodes.filter((node) => {
      if (!searchstr.value) return true;
      return node[props?.itemname]
        .toLowerCase()
        .includes(searchstr.value.toLowerCase());
    });

  return filtered(props?.nodes);
});

onMounted(() => {
  allNodes.value = allNodesIds(props?.nodes);
  if (props?.expandall && dispNodes.value?.length > 0) tree.value?.expandAll();
});

watch(
  () => selected.value,
  (newVal) => {
    if (newVal)
      emit("update:tree", {
        action: "selected",
        payload: { selected: newVal },
      });
  }
);

watch(
  () => props.expandall,
  (newVal) => {
    if (!newVal) expanded.value = [];
    else tree.value?.expandAll();
  }
);

watch(
  () => ticked.value,
  (newVal, oldVal) => {
    let currEl;

    if (newVal.length < oldVal.length) {
      currEl = oldVal.find((el) => !newVal.includes(el));

      switch (props?.tickstrategy) {
        case TICK_STRATEGIES.STRICT_LEAF:
          ticked.value = untickChildren(currEl, dispNodes.value, ticked.value);
          break;
        case TICK_STRATEGIES.LEAF_MUTUAL:
          ticked.value = untickBranch(currEl, dispNodes.value, ticked.value);
          break;
      }

      selectall.value = false;
    } else {
      currEl = newVal.find((el) => !oldVal.includes(el));

      switch (props?.tickstrategy) {
        case TICK_STRATEGIES.STRICT_LEAF:
          ticked.value = tickChildren(currEl, dispNodes.value, ticked.value);
          break;
        case TICK_STRATEGIES.LEAF_MUTUAL:
          ticked.value = tickBranch(currEl, dispNodes.value, ticked.value);
          break;
      }

      if (newVal.length == allNodes.value?.length) selectall.value = true;
    }

    emit("update:tree", {
      action: "ticked",
      payload: { ticked: ticked.value },
    });
  },
  {
    deep: true,
  }
);

function addRootNode() {
  $q.dialog({
    component: ExtendedDialog,
    componentProps: {
      title: `New ${props?.nodename}`,
      component: EditableTreeForm,
      modelValue: {
        nodename: null,
        parentname: null,
        nodelabel: props?.nodename,
      },
      showPostData: true,
      returnData: "all",
      scrollComponent: true,
      greedy: true,
    },
  }).onOk(async (resp) => {
    const nodename = resp?.modelValue?.nodename;

    if (!isValidNodeName(props?.nodes, nodename, props?.itemname)) {
      alert(`Node name "${nodename}" already exists`);
      // $q.dialog({
      //   component: dialogError,
      //   componentProps: {
      //     title: "Error",
      //     message: `Node name "${nodename}" already exists`,
      //   },
      // });
    } else {
      emit("update:tree", {
        action: "add-root",
        payload: { itemname: nodename },
      });
    }
  });
}

function addNode(selected) {
  const itemName = findCurrNode(selected, dispNodes.value)?.[props.itemname];

  $q.dialog({
    component: ExtendedDialog,
    componentProps: {
      title: `Add ${props?.nodename}`,
      component: EditableTreeForm,
      modelValue: {
        nodename: null,
        parentname: itemName,
        nodelabel: props?.nodename,
      },
      showPostData: true,
      returnData: "all",
      scrollComponent: true,
      greedy: true,
    },
  }).onOk(async (resp) => {
    const nodename = resp?.modelValue?.nodename;

    if (!isValidNodeName(props?.nodes, nodename, props?.itemname, selected)) {
      alert(`Node name "${nodename}" already exists`);
      // $q.dialog({
      //   component: dialogError,
      //   componentProps: {
      //     title: "Error",
      //     message: `Node name "${nodename}" already exists`,
      //   },
      // });
    } else {
      emit("update:tree", {
        action: "add",
        payload: { parentid: selected, itemname: nodename },
      });
    }
  });
}

function editNode(selected) {
  const item = findCurrNode(selected, dispNodes.value);
  const parentid = item?.[props.parentid];
  const nodename = item?.[props.itemname];
  const parentname = findCurrNode(item[props.parentid], dispNodes.value)?.[
    props.itemname
  ];

  $q.dialog({
    component: ExtendedDialog,
    componentProps: {
      title: `Edit ${props?.nodename}`,
      component: EditableTreeForm,
      modelValue: reactive({
        nodename,
        parentname,
        nodelabel: props?.nodename,
      }),
      showPostData: true,
      returnData: "all",
      scrollComponent: true,
      greedy: true,
    },
  }).onOk(async (resp) => {
    const nodename = resp?.modelValue?.nodename;

    if (!isValidNodeName(props?.nodes, nodename, props?.itemname, parentid)) {
      alert(`Node name "${nodename}" already exists`);
      // $q.dialog({
      //   component: dialogError,
      //   componentProps: {
      //     title: "Error",
      //     message: `Node name "${nodename}" already exists`,
      //   },
      // });
    } else {
      emit("update:tree", {
        action: "edit",
        payload: {
          itemid: selected,
          itemname: nodename,
          parentid,
        },
      });
    }
  });
}

function deleteNode(selected) {
  const itemName = findCurrNode(selected, dispNodes.value)?.[props.itemname];

  $q.dialog({
    component: ExtendedDialog,
    componentProps: {
      title: `Delete ${props?.nodename}`,
      component: `Delete ${props?.nodename.toLowerCase()}: "${itemName}"?`,
      showPostData: true,
      returnData: "all",
      scrollComponent: true,
      greedy: true,
    },
  }).onOk(() => {
    emit("update:tree", { action: "delete", payload: { itemid: selected } });
  });
}

function untickAll() {
  if (!selectall.value) ticked.value = [];
  else ticked.value = allNodesIds(props?.nodes);
}
</script>

<template>
  <div class="row q-gutter-x-sm q-mb-sm">
    <q-input
      v-if="searchable"
      ref="input"
      :label="searchlabel"
      v-model="searchstr"
      debounce="500"
      :mask="mask"
      class="col"
      bottom-slots
    >
      <template v-slot:prepend>
        <q-icon name="search" />
      </template>
      <template v-slot:append>
        <q-icon
          v-if="!!searchstr"
          name="close"
          @click="searchstr = null"
          class="cursor-pointer"
        />
      </template>
      <template v-if="!!searchstr" v-slot:hint>
        <span class="text-primary">
          {{ dispNodes.length || 0 }} records found
        </span>
      </template>
    </q-input>
    <q-btn
      v-if="editable"
      class="col-4 q-pr-sm"
      icon="add"
      :label="`New ${nodename}`"
      dense
      @click="addRootNode"
      style="max-height: 40px"
    />
  </div>
  <div :class="`q-pa-sm ${bgcolor}`">
    <q-tree
      ref="tree"
      v-bind="$attrs"
      :nodes="dispNodes"
      :node-key="itemid"
      :tick-strategy="!selectable ? 'none' : strategy"
      v-model:ticked="ticked"
      v-model:selected="selected"
      v-model:expanded="expanded"
      color="primary"
      text-color="primary"
      selected-color="primary"
    >
      <template v-slot:default-header="prop">
        <div class="row q-gutter-sm" style="background-color: none">
          <div v-if="!prop?.node.link" style="min-width: 200px">
            {{ prop?.node[itemname] }}
          </div>

          <EssentialLink
            v-else
            :lang="locale"
            :infotype="infotype"
            :label="prop?.node.link"
          />

          <add-edit-delete
            v-if="editable && selected === prop?.node[itemid]"
            @add="addNode(selected)"
            @edit="editNode(selected)"
            @delete="deleteNode(selected)"
          />
        </div>
      </template>
      <template v-for="(_, name) in $slots" v-slot:[name]="slotData">
        <slot :name="name" v-bind="slotData || {}" />
      </template>
    </q-tree>
  </div>
  <q-checkbox
    v-if="selectable"
    :disable="nodes.length == 0 || tickstrategy == 'none'"
    v-model="selectall"
    label="All selected"
    color="primary"
    unchecked-color="red"
    class="custom-checkbox text-primary"
    @click="untickAll"
  />
</template>
