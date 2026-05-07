class Node {
  constructor(value) {
    this.data = value;
    this.right = null;
    this.left = null;
  }
}

export class Tree {
  constructor(arr) {
    let cleanArr = [];
    cleanArr = [...new Set(_sort(arr))];
    this.root = _buildTree(cleanArr, 0, cleanArr.length - 1);
  }

  includes(value) {
    const checkNode = (node, value) => {
      if (!node) return false;
      if (node.data === value) return true;
      if (value < node.data) return checkNode(node.left, value);
      return checkNode(node.right, value);
    };

    return checkNode(this.root, value);
  }

  insert(value) {
    const insertNode = (node, value) => {
      if (!node) return new Node(value);

      if (value < node.data) {
        node.left = insertNode(node.left, value);
      } else if (value > node.data) {
        node.right = insertNode(node.right, value);
      }
      return node;
    };

    this.root = insertNode(this.root, value);
  }
}

function _buildTree(arr, start, end) {
  let mid = Math.floor((start + end) / 2);

  let result = null;

  if (start > end) {
    return null;
  } else {
    result = new Node(arr[mid]);
    result.left = _buildTree(arr, start, mid - 1);
    result.right = _buildTree(arr, mid + 1, end);
  }

  return result;
}

function _sort(arr) {
  const size = arr.length;
  const mid = Math.floor(size / 2);
  let merged = [];

  // Base case
  if (size <= 1) return arr;

  // Dividing
  const left = _sort(arr.slice(0, mid));
  const right = _sort(arr.slice(mid));

  // Merging
  let i = 0;
  let j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      merged.push(left[i++]);
    } else {
      merged.push(right[j++]);
    }
  }
  // Append remaining elements
  return merged.concat(left.slice(i)).concat(right.slice(j));
}

export const getHeight = (node) => {
  if (node === null) return -1;
  return Math.max(getHeight(node.left), getHeight(node.right)) + 1;
};

//  ---- For visualizing results ----
// const prettyPrint = (node, prefix = "", isLeft = true) => {
//   if (node === null || node === undefined) {
//     return;
//   }

//   prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
//   console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
//   prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
// };

// const tree0 = new Tree([...Array(2).keys()].map((i) => i + 1));
// const tree1 = new Tree([...Array(4).keys()].map((i) => i + 1));
// const tree2 = new Tree([...Array(8).keys()].map((i) => i + 1));
// const tree3 = new Tree([...Array(16).keys()].map((i) => i + 1));

// const trees = [tree0, tree1, tree2, tree3];

// for (const tree of trees) {
//   console.log(`Height = ${getHeight(tree.root)}`);
//   prettyPrint(tree.root);
// }
