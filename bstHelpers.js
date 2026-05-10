import { Node } from "./bst.js";

export function _buildTree(arr, start, end) {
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

export function _sort(arr) {
  if (!arr) return;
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

export function getHeight(node) {
  if (node === null) return -1;
  return Math.max(getHeight(node.left), getHeight(node.right)) + 1;
}

export function findMin(node) {
  if (!node.left) return node;
  return findMin(node.left);
}
