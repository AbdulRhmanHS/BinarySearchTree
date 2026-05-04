class Node {
  constructor(value) {
    this.data = value;
    this.right = null;
    this.left = null;
  }
}

class Tree {
  constructor(arr) {
    _sort(arr);
    _removeDuplicates(arr);
    this.root = _buildTree(arr, 0, arr.length - 1);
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
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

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

function _removeDuplicates() {}
