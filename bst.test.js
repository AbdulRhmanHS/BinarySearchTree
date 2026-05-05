import { Tree, getHeight } from "./bst";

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
        expect(getHeight(trees[i].root)).toBe(i + 1);
      }
    });
  });
});
