import { Tree } from "./bst";

describe("Tree", () => {
  describe("Root tree", () => {
    test("Should return the root node of the BST from an unsorted array", () => {
      const arr = [4, 3, 123, 323, 11, 5, 0, 34];
      const tree = new Tree(arr);

      expect(tree.root.data).toBe(5);
    });

    test("Should return the root node of the BST from an array with duplicates", () => {
      const arr = [1, 3, 3, 2, 1, 5, 6, 6];
      const tree = new Tree(arr);

      expect(tree.root.data).toBe(3);
    });

    test("Should return the left and right nodes of the tree", () => {
      const arr = [4, 3, 123, 323, 11, 5, 0, 34];
      const tree = new Tree(arr);

      expect(tree.root.left.data).toBe(3);
      expect(tree.root.right.data).toBe(34);
    });

    test("Should return the true order of a BST", () => {
      const arr = [4, 3, 123, 323, 11, 5, 0, 34];
      const tree = new Tree(arr);

      expect(tree.root.left.data).toBeLessThan(tree.root.data);
      expect(tree.root.right.data).toBeGreaterThan(tree.root.data);
    });

    test("Should return the true balance for a BST", () => {
      const tree0 = new Tree([...Array(2).keys()].map((i) => i + 1));
      const tree1 = new Tree([...Array(4).keys()].map((i) => i + 1));
      const tree2 = new Tree([...Array(8).keys()].map((i) => i + 1));
      const tree3 = new Tree([...Array(16).keys()].map((i) => i + 1));

      const trees = [tree0, tree1, tree2, tree3];

      for (let i = 0; i < trees.length; i++) {
        expect(trees[i].height(trees[i].root)).toBe(i + 1);
      }
    });
  });

  describe("includes", () => {
    test("should return true for existing values and false for others", () => {
      const tree = new Tree([10, 20, 30, 40, 50]);

      expect(tree.includes(30)).toBeTruthy();
      expect(tree.includes(10)).toBeTruthy();
      expect(tree.includes(100)).toBeFalsy();
    });

    test("Should handle a large randomized array correctly", () => {
      const randomArray = Array.from({ length: 100 }, () =>
        Math.floor(Math.random() * 1000),
      );
      const tree = new Tree(randomArray);

      randomArray.forEach((num) => {
        expect(tree.includes(num)).toBeTruthy();
      });

      expect(tree.includes(-1)).toBeFalsy();
      expect(tree.includes(1001)).toBeFalsy();
    });
  });

  describe("insert", () => {
    test("should insert into empty tree", () => {
      const tree = new Tree([]);
      tree.insert(10);

      expect(tree.root.data).toBe(10);
      expect(tree.root.left).toBeNull();
      expect(tree.root.right).toBeNull();
    });

    test("should insert smaller values to the left", () => {
      const tree = new Tree([20]);
      tree.insert(10);

      expect(tree.root.data).toBe(20);
      expect(tree.root.left.data).toBe(10);
      expect(tree.root.right).toBeNull();
    });

    test("should insert larger values to the right", () => {
      const tree = new Tree([20]);
      tree.insert(30);

      expect(tree.root.data).toBe(20);
      expect(tree.root.left).toBeNull();
      expect(tree.root.right.data).toBe(30);
    });

    test("should handle multiple insertions correctly", () => {
      const tree = new Tree([50]);
      tree.insert(30);
      tree.insert(70);
      tree.insert(20);
      tree.insert(40);

      expect(tree.root.data).toBe(50);
      expect(tree.root.left.data).toBe(30);
      expect(tree.root.right.data).toBe(70);
      expect(tree.root.left.left.data).toBe(20);
      expect(tree.root.left.right.data).toBe(40);
    });

    test("should not insert duplicate values", () => {
      const tree = new Tree([50, 30, 70]);
      const originalStructure = JSON.stringify(tree.root);

      tree.insert(50);
      tree.insert(30);
      tree.insert(70);

      expect(JSON.stringify(tree.root)).toBe(originalStructure);
    });

    test("should handle negative numbers", () => {
      const tree = new Tree([0]);
      tree.insert(-10);
      tree.insert(-5);
      tree.insert(5);

      expect(tree.root.data).toBe(0);
      expect(tree.root.left.data).toBe(-10);
      expect(tree.root.left.right.data).toBe(-5);
      expect(tree.root.right.data).toBe(5);
    });
  });

  describe("deleteItem", () => {
    test("should delete the leaf node with the specified value", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      tree.deleteItem(8);

      expect(tree.includes(8)).toBeFalsy();
      expect(tree.height(tree.root)).toBe(2);
    });

    test("should do nothing when the value is not found", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      const treeCopy = JSON.parse(JSON.stringify(tree.root));

      tree.deleteItem(9);
      expect(tree.root).toEqual(treeCopy);
    });

    test("should promote the child when deleting a node with one child", () => {
      const tree = new Tree();
      tree.insert(50);
      tree.insert(30);
      tree.insert(20);

      tree.deleteItem(30);

      expect(tree.root.data).toBe(50);
      expect(tree.root.left.data).toBe(20);
      expect(tree.root.left.left).toBeNull();
    });

    test("should replace with in-order successor when deleting node with two children", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      const expectedTree = new Tree();
      [5, 6, 2, 3, 1, 7, 8].forEach((item) => expectedTree.insert(item));
      tree.deleteItem(4);

      expect(tree.root.data).toBe(5);
      expect(tree.root.right.left).toBeNull();
      expect(tree).toEqual(expectedTree);
    });
  });

  describe("levelOrderForEach", () => {
    test("should throw an error when no callback is provided", () => {
      const tree = new Tree();
      expect(() => tree.levelOrderForEach()).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.levelOrderForEach(null)).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.levelOrderForEach(undefined)).toThrow(
        new Error("Callback is required"),
      );
    });

    test("should throw an error when callback is not a function", () => {
      const tree = new Tree();
      expect(() => tree.levelOrderForEach(0)).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.levelOrderForEach("string")).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.levelOrderForEach({})).toThrow(
        new TypeError("Callback must be a function"),
      );
    });

    test("should call the callback on each value", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      tree.levelOrderForEach((node) => {
        node.data *= 2;
      });
      const expectedTree = new Tree();
      [8, 4, 12, 2, 6, 10, 14, 16].forEach((item) => expectedTree.insert(item));

      expect(tree).toEqual(expectedTree);
    });

    test("should call the callback in breadth-first level order", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      let arr = [];
      tree.levelOrderForEach((node) => {
        arr.push(node.data);
      });

      expect(arr).toEqual([4, 2, 6, 1, 3, 5, 7, 8]);
    });
  });

  describe("preOrderForEach", () => {
    test("should throw an error when no callback is provided", () => {
      const tree = new Tree();
      expect(() => tree.preOrderForEach()).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.preOrderForEach(null)).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.preOrderForEach(undefined)).toThrow(
        new Error("Callback is required"),
      );
    });

    test("should throw an error when callback is not a function", () => {
      const tree = new Tree();
      expect(() => tree.preOrderForEach(0)).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.preOrderForEach("string")).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.preOrderForEach({})).toThrow(
        new TypeError("Callback must be a function"),
      );
    });

    test("should call the callback on each value", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      tree.preOrderForEach((node) => {
        node.data *= 2;
      });
      const expectedTree = new Tree();
      [8, 4, 12, 2, 6, 10, 14, 16].forEach((item) => expectedTree.insert(item));

      expect(tree).toEqual(expectedTree);
    });

    test("should call the callback in pre-order depth level order", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      let arr = [];
      tree.preOrderForEach((node) => {
        arr.push(node.data);
      });

      expect(arr).toEqual([4, 2, 1, 3, 6, 5, 7, 8]);
    });
  });

  describe("inOrderForEach", () => {
    test("should throw an error when no callback is provided", () => {
      const tree = new Tree();
      expect(() => tree.inOrderForEach()).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.inOrderForEach(null)).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.inOrderForEach(undefined)).toThrow(
        new Error("Callback is required"),
      );
    });

    test("should throw an error when callback is not a function", () => {
      const tree = new Tree();
      expect(() => tree.inOrderForEach(0)).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.inOrderForEach("string")).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.inOrderForEach({})).toThrow(
        new TypeError("Callback must be a function"),
      );
    });

    test("should call the callback on each value", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      tree.inOrderForEach((node) => {
        node.data *= 2;
      });
      const expectedTree = new Tree();
      [8, 4, 12, 2, 6, 10, 14, 16].forEach((item) => expectedTree.insert(item));

      expect(tree).toEqual(expectedTree);
    });

    test("should call the callback in breadth-first in order", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      let arr = [];
      tree.inOrderForEach((node) => {
        arr.push(node.data);
      });

      expect(arr).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    });
  });

  describe("postOrderForEach", () => {
    test("should throw an error when no callback is provided", () => {
      const tree = new Tree();
      expect(() => tree.postOrderForEach()).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.postOrderForEach(null)).toThrow(
        new Error("Callback is required"),
      );
      expect(() => tree.postOrderForEach(undefined)).toThrow(
        new Error("Callback is required"),
      );
    });

    test("should throw an error when callback is not a function", () => {
      const tree = new Tree();
      expect(() => tree.postOrderForEach(0)).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.postOrderForEach("string")).toThrow(
        new TypeError("Callback must be a function"),
      );
      expect(() => tree.postOrderForEach({})).toThrow(
        new TypeError("Callback must be a function"),
      );
    });

    test("should call the callback on each value", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      tree.postOrderForEach((node) => {
        node.data *= 2;
      });
      const expectedTree = new Tree();
      [8, 4, 12, 2, 6, 10, 14, 16].forEach((item) => expectedTree.insert(item));

      expect(tree).toEqual(expectedTree);
    });

    test("should call the callback in breadth-first post order", () => {
      const tree = new Tree([...Array(8).keys()].map((i) => i + 1));
      let arr = [];
      tree.postOrderForEach((node) => {
        arr.push(node.data);
      });

      expect(arr).toEqual([1, 3, 2, 5, 8, 7, 6, 4]);
    });
  });

  describe("height", () => {
    test("should return -1 for null node", () => {
      const tree = new Tree([]);
      expect(tree.height(null)).toBe(-1);
    });

    test("should return 0 for single node tree", () => {
      const tree = new Tree([5]);
      expect(tree.height(tree.root)).toBe(0);
    });

    test("should return correct height for balanced tree", () => {
      const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
      expect(tree.height(tree.root)).toBe(2);
    });
  });

  describe("depth", () => {
    test("should return 0 for root node", () => {
      const tree = new Tree([5]);
      expect(tree.depth(tree.root)).toBe(0);
    });

    test("should return correct depth for left child", () => {
      const tree = new Tree([10, 5]);
      expect(tree.root.left).toBeNull();
      expect(tree.depth(tree.root.right)).toBe(1);
    });

    test("should return correct depth for right child", () => {
      const tree = new Tree([10, 15]);
      expect(tree.depth(tree.root.right)).toBe(1);
    });

    test("should return correct depth for deep left subtree", () => {
      const tree = new Tree();
      [10, 5, 3, 2, 1].forEach((val) => tree.insert(val));
      expect(tree.depth(tree.root.left.left.left.left)).toBe(4);
    });

    test("should return correct depth for deep right subtree", () => {
      const tree = new Tree();
      [1, 2, 3, 4, 5].forEach((val) => tree.insert(val));
      expect(tree.depth(tree.root.right.right.right.right)).toBe(4);
    });

    test("should handle depth for nodes with same value at different positions", () => {
      const tree = new Tree();
      [10, 5, 15, 5, 15].forEach((val) => tree.insert(val));

      const leftNode = tree.root.left;
      const rightNode = tree.root.right;

      expect(tree.depth(leftNode)).toBe(1);
      expect(tree.depth(rightNode)).toBe(1);
    });

    test("should return undefined for null node", () => {
      const tree = new Tree([1, 2, 3]);
      expect(tree.depth(null)).toBeUndefined();
    });
  });

  describe("isBalanced", () => {
    test("should return true for empty tree", () => {
      const tree = new Tree([]);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should return true for single node tree", () => {
      const tree = new Tree([5]);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should return true for perfectly balanced tree", () => {
      const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should return true for tree with height difference of 1", () => {
      const tree = new Tree([1, 2, 3, 4, 5]);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should return false for left-heavy unbalanced tree", () => {
      const tree = new Tree();
      [5, 4, 3, 2, 1].forEach((val) => tree.insert(val));
      expect(tree.isBalanced()).toBeFalsy();
    });

    test("should return false for right-heavy unbalanced tree", () => {
      const tree = new Tree();
      [1, 2, 3, 4, 5].forEach((val) => tree.insert(val));
      expect(tree.isBalanced()).toBeFalsy();
    });

    test("should return false for tree with unbalanced subtree", () => {
      const tree = new Tree();
      tree.insert(10);
      tree.insert(5);
      tree.insert(15);
      tree.insert(2);
      tree.insert(1);
      expect(tree.isBalanced()).toBeFalsy();
    });

    test("should return true after rebalancing operations", () => {
      const tree = new Tree();
      [10, 5, 15, 3, 7, 12, 18].forEach((val) => tree.insert(val));
      expect(tree.isBalanced()).toBeTruthy();

      tree.insert(1);
      tree.insert(0);
      tree.insert(-1);
      expect(tree.isBalanced()).toBeFalsy();

      tree.deleteItem(-1);
      tree.deleteItem(0);
      tree.deleteItem(1);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should work correctly on specific nodes", () => {
      const tree = new Tree();
      [10, 5, 15, 3, 7, 12, 18].forEach((val) => tree.insert(val));

      expect(tree.isBalanced(tree.root)).toBeTruthy();
      expect(tree.isBalanced(tree.root.left)).toBeTruthy();
      expect(tree.isBalanced(tree.root.right)).toBeTruthy();
    });

    test("should handle complex tree structure", () => {
      const tree = new Tree();
      [20, 10, 30, 5, 15, 25, 35, 3, 7].forEach((val) => tree.insert(val));
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should return false for deeply nested unbalanced tree", () => {
      const tree = new Tree();
      for (let i = 0; i < 10; i++) {
        tree.insert(i);
      }
      expect(tree.isBalanced()).toBeFalsy();
    });
  });

  describe("rebalance", () => {
    test("should do nothing when tree is already balanced", () => {
      const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
      const originalRoot = JSON.stringify(tree.root);

      tree.rebalance();

      expect(JSON.stringify(tree.root)).toBe(originalRoot);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should balance a left-heavy unbalanced tree", () => {
      const tree = new Tree();
      [5, 4, 3, 2, 1].forEach((val) => tree.insert(val));

      expect(tree.isBalanced()).toBeFalsy();

      tree.rebalance();

      expect(tree.isBalanced()).toBeTruthy();
      expect(tree.height(tree.root)).toBeLessThanOrEqual(2);
    });

    test("should balance a right-heavy unbalanced tree", () => {
      const tree = new Tree();
      [1, 2, 3, 4, 5].forEach((val) => tree.insert(val));

      expect(tree.isBalanced()).toBeFalsy();

      tree.rebalance();

      expect(tree.isBalanced()).toBeTruthy();
      expect(tree.height(tree.root)).toBeLessThanOrEqual(2);
    });

    test("should preserve all values after rebalancing", () => {
      const tree = new Tree();
      const values = [10, 5, 15, 3, 7, 12, 18, 1, 20];
      values.forEach((val) => tree.insert(val));

      tree.rebalance();

      values.forEach((val) => {
        expect(tree.includes(val)).toBeTruthy();
      });
    });

    test("should handle empty tree", () => {
      const tree = new Tree([]);

      expect(() => tree.rebalance()).not.toThrow();
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should handle single node tree", () => {
      const tree = new Tree([5]);
      const originalRoot = JSON.stringify(tree.root);

      tree.rebalance();

      expect(JSON.stringify(tree.root)).toBe(originalRoot);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should reduce height of deeply unbalanced tree", () => {
      const tree = new Tree();
      for (let i = 0; i < 15; i++) {
        tree.insert(i);
      }

      const originalHeight = tree.height(tree.root);
      expect(tree.isBalanced()).toBeFalsy();

      tree.rebalance();

      expect(tree.height(tree.root)).toBeLessThan(originalHeight);
      expect(tree.isBalanced()).toBeTruthy();
    });

    test("should maintain BST property after rebalancing", () => {
      const tree = new Tree();
      [50, 30, 70, 20, 40, 60, 80, 10, 90].forEach((val) => tree.insert(val));

      tree.rebalance();

      const validateBST = (node, min = -Infinity, max = Infinity) => {
        if (!node) return true;
        if (node.data <= min || node.data >= max) return false;
        return (
          validateBST(node.left, min, node.data) &&
          validateBST(node.right, node.data, max)
        );
      };

      expect(validateBST(tree.root)).toBeTruthy();
    });

    test("should handle tree with duplicate insertions", () => {
      const tree = new Tree([1, 2, 3]);
      tree.insert(1);
      tree.insert(2);
      tree.insert(3);

      tree.rebalance();

      expect(tree.isBalanced()).toBeTruthy();
      expect(tree.includes(1)).toBeTruthy();
      expect(tree.includes(2)).toBeTruthy();
      expect(tree.includes(3)).toBeTruthy();
    });

    test("should work correctly after multiple insertions and deletions", () => {
      const tree = new Tree([10, 5, 15]);
      tree.insert(20);
      tree.insert(25);
      tree.insert(30);
      tree.deleteItem(5);
      tree.deleteItem(10);

      expect(tree.isBalanced()).toBeFalsy();

      tree.rebalance();

      expect(tree.isBalanced()).toBeTruthy();
      expect(tree.includes(15)).toBeTruthy();
      expect(tree.includes(20)).toBeTruthy();
      expect(tree.includes(25)).toBeTruthy();
      expect(tree.includes(30)).toBeTruthy();
    });
  });
});
