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
    let isFound = false;
    let tmp = this.root;

    while (tmp) {
      if (tmp.data === value) {
        isFound = true;
        break;
      } else if (tmp.data < value) {
        tmp = tmp.right;
      } else {
        tmp = tmp.left;
      }
    }

    return isFound;
  }

  insert(value) {
    let tmp = this.root;
    let prev = null;

    if (!tmp) {
      this.root = new Node(value);
      return;
    }

    // Traverse the tree
    while (tmp) {
      if (tmp.data === value) {
        return;
      } else if (tmp.data < value) {
        prev = tmp;
        tmp = tmp.right;
      } else {
        prev = tmp;
        tmp = tmp.left;
      }
    }

    if (prev.data > value) {
      prev.left = new Node(value);
    } else {
      prev.right = new Node(value);
    }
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
