import { TreeNode } from "./TreeNode";
export class BinarySearchTree {
    constructor() {
      this.root = null;
    }
  
    // Construct a binary tree out of a sorted list
    constructBalancedTree(sortedList) {
      this.root = this.constructBalancedTreeHelper(sortedList, 0, sortedList.length - 1);
    }
  
    constructBalancedTreeHelper(sortedList, start, end) {
      if (start > end) {
        return null;
      }
  
      const mid = Math.floor((start + end) / 2);
      const newNode = new TreeNode(sortedList[mid]);
  
      newNode.left = this.constructBalancedTreeHelper(sortedList, start, mid - 1);
      newNode.right = this.constructBalancedTreeHelper(sortedList, mid + 1, end);
  
      return newNode;
    }
  }
  