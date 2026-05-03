class Node {
  constructor(val) {
    this.value = val;
    this.right = null;
    this.left = null;
  }
}

class Tree {
  constructor(arr) {
    this.root = buildTree();
  }
}
