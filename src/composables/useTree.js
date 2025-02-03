export const useTreeProps = {
  operid: Number,
  label: String,
  mask: String,
  manageMode: {
    type: Boolean,
    default: false,
  },
  selitems: {
    type: Array,
    default: [],
  },
  itemid: {
    type: String,
    default: "itemid",
  },
  parentid: {
    type: String,
    default: "parentid",
  },
  treeview: {
    type: Boolean,
    default: false,
  },
  tickStrategy: {
    type: String,
    default: "strict-leaf",
  },
  filterServerSide: {
    type: Boolean,
    default: true,
  },
  searchfield: {
    type: String,
    default: "searchstr",
  },
  showlist: {
    type: String,
    default: "showlist",
  },
  limit: {
    type: Number,
    default: null,
  },
  showall: {
    type: Boolean,
    default: false,
  },
  dsqltag: {
    type: String,
    default: "search",
  },
  dsqlFilter: {},
  multipleSelection: Boolean,
};

export const useTreeEmits = ["update:selitems"];

export default (key_id, key_parentid) => {
  const TICK_STRATEGIES = Object.freeze({
    NONE: "none",
    STRICT: "strict",
    LEAF: "leaf",
    LEAF_FILTERED: "leaf-filtered",
    STRICT_LEAF: "strict-leaf",
    LEAF_MUTUAL: "leaf-mutual",
  });

  function pushItemInTree(tree, parentid, itemToPush) {
    for (const item of tree) {
      if (item[key_id] === parentid) {
        if (!item.children) item.children = [];

        item.children.push(itemToPush);
      } else if (item.children) {
        pushItemInTree(item.children, parentid, itemToPush);
      }
    }
  }

  function treeDbtoJson(dbtree) {
    let jsontree = [];

    if (!dbtree) return jsontree;

    for (const item of dbtree) {
      if (!item[key_parentid]) {
        jsontree.push(item);
      } else {
        pushItemInTree(jsontree, item[key_parentid], item);
      }
    }

    return jsontree;
  }

  function allNodesIds(nodes, allNodes = []) {
    if (nodes?.length > 0) {
      for (const node of nodes) {
        const index = allNodes.findIndex((n) => n == node[key_id]);
        if (index < 0) {
          allNodes.push(node[key_id]);
          if (node?.children) allNodesIds(node.children, allNodes);
        }
      }
    }

    return allNodes;
  }

  const findCurrNode = (curr, nodes) => {
    if (!Array.isArray(nodes)) return null;

    for (const node of nodes) {
      if (node[key_id] == curr) return node;
      if (node.children) {
        const found = findCurrNode(curr, node.children);
        if (found) return found;
      }
    }

    return null;
  };

  function tickChildren(currTicked, nodes, ticked = []) {
    if (currTicked && !ticked.includes(currTicked)) ticked.push(currTicked);

    const tickedObj = findCurrNode(currTicked, nodes);

    if (tickedObj?.children) {
      const tickAllChildren = (children) => {
        for (const child of children) {
          if (!ticked.includes(child[key_id])) ticked.push(child[key_id]);
          if (child.children) tickAllChildren(child.children);
        }
      };
      tickAllChildren(tickedObj.children);
    }

    return ticked;
  }

  function untickChildren(currUnticked, nodes, ticked = []) {
    const tickedObj = findCurrNode(currUnticked, nodes);

    if (tickedObj?.children) {
      const untickAllChildren = (children) => {
        for (const child of children) {
          const childIndex = ticked.indexOf(child[key_id]);
          if (childIndex > -1) ticked.splice(childIndex, 1);
          if (child.children) untickAllChildren(child.children);
        }
      };
      untickAllChildren(tickedObj.children);
    }

    return ticked;
  }

  function tickParents(currTicked, nodes, ticked = []) {
    const tickedObj = findCurrNode(currTicked, nodes);
    const tickedHasParent = !!tickedObj?.[key_parentid];
    if (!tickedHasParent) return ticked;

    const parenObj = findCurrNode(tickedObj[key_parentid], nodes);

    if (parenObj && !ticked.includes(parenObj[key_id])) {
      ticked.push(parenObj[key_id]);
      tickParents(parenObj[key_id], nodes, ticked);
    }

    return ticked;
  }

  function untickParents(currUnticked, nodes, ticked = []) {
    const tickedObj = findCurrNode(currUnticked, nodes);
    const tickedHasParent = !!tickedObj?.[key_parentid];
    if (!tickedHasParent) return ticked;

    const parentObj = findCurrNode(tickedObj[key_parentid], nodes);
    const allChildrenUnticked = parentObj?.children.every(
      (child) => !ticked.includes(child[key_id])
    );

    if (allChildrenUnticked) {
      const parentIndex = ticked.indexOf(parentObj[key_id]);
      if (parentIndex > -1) {
        ticked.splice(parentIndex, 1);
      }

      return untickParents(parentObj[key_id], nodes, ticked);
    }

    return ticked;
  }

  function tickBranch(currTicked, nodes, ticked = []) {
    return tickChildren(
      currTicked,
      nodes,
      tickParents(currTicked, nodes, ticked)
    );
  }

  function untickBranch(currUnticked, nodes, ticked = []) {
    return untickChildren(
      currUnticked,
      nodes,
      untickParents(currUnticked, nodes, ticked)
    );
  }

  function isValidNodeName(nodes, nodename, itemname, itemid = null) {
    const currObj = !itemid
      ? nodes
      : findCurrNode(itemid, nodes)?.children || [];
    return currObj.findIndex((el) => el[itemname] == nodename) < 0;
  }

  return {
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
  };
};
