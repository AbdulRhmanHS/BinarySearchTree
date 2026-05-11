import { _sort, _buildTree, findMin } from "./bstHelpers.js";

export class Node {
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

  deleteItem(value) {
    const del = (node, value) => {
      if (!node) return null;

      if (value < node.data) {
        node.left = del(node.left, value);
      } else if (value > node.data) {
        node.right = del(node.right, value);
      } else {
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;

        const tempNode = findMin(node.right);
        node.data = tempNode.data;
        node.right = del(node.right, tempNode.data);
      }
      return node;
    };

    this.root = del(this.root, value);
  }

  levelOrderForEach(callback) {
    if (callback === undefined || callback === null) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    let queue = [this.root];
    while (queue.length > 0) {
      let current = queue.shift();
      callback(current);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  }

  preOrderForEach(callback) {
    if (callback === undefined || callback === null) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    preOrder = (root) => {
      if (!root) return;
      callback(root);
      preOrder(root.left);
      preOrder(root.right);
    };

    preOrder(this.root);
  }

  inOrderForEach(callback) {
    if (callback === undefined || callback === null) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    inOrder = (root) => {
      if (!root) return;
      inOrder(root.left);
      callback(root);
      inOrder(root.right);
    };

    inOrder(this.root);
  }

  postOrderForEach(callback) {
    if (callback === undefined || callback === null) {
      throw new Error("Callback is required");
    }
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    postOrder = (root) => {
      if (!root) return;
      postOrder(root.left);
      postOrder(root.right);
      callback(root);
    };

    postOrder(this.root);
  }
}

//  ---- For visualizing results ----
// import { getHeight } from "./bstHelpers.js";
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
