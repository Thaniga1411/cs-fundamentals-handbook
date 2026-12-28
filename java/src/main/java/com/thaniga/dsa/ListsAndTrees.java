package com.thaniga.dsa;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.List;
import java.util.Queue;

public final class ListsAndTrees {
    private ListsAndTrees() { }

    public static final class ListNode {
        public final int value;
        public ListNode next;

        public ListNode(int value, ListNode next) {
            this.value = value;
            this.next = next;
        }
    }

    public record TreeNode(int value, TreeNode left, TreeNode right) { }

    /** Reverse a Linked List. Idea: walk once, pointing each node back at the one before. Time O(n), space O(1). */
    public static ListNode reverse(ListNode head) {
        ListNode previous = null;
        while (head != null) {
            ListNode next = head.next;
            head.next = previous;
            previous = head;
            head = next;
        }
        return previous;
    }

    /** Linked List Cycle (Floyd). Idea: on a loop, a runner at double speed always meets the walker. Time O(n), space O(1). */
    public static boolean hasCycle(ListNode head) {
        ListNode slow = head;
        ListNode fast = head;
        while (fast != null && fast.next != null) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return true;
            }
        }
        return false;
    }

    /** Level Order Traversal. Idea: the queue's size at the start of a round is that level's size. Time O(n), space O(n). */
    public static List<List<Integer>> levels(TreeNode root) {
        List<List<Integer>> levels = new ArrayList<>();
        Queue<TreeNode> queue = new ArrayDeque<>();
        if (root != null) {
            queue.add(root);
        }
        while (!queue.isEmpty()) {
            List<Integer> level = new ArrayList<>();
            for (int remaining = queue.size(); remaining > 0; remaining--) {
                TreeNode node = queue.remove();
                level.add(node.value());
                if (node.left() != null) {
                    queue.add(node.left());
                }
                if (node.right() != null) {
                    queue.add(node.right());
                }
            }
            levels.add(level);
        }
        return levels;
    }

    /**
     * Validate Binary Search Tree. Idea: pass down the range each node must fit in.
     * Comparing a node only with its own children is the classic mistake. Time O(n), space O(height).
     */
    public static boolean isSearchTree(TreeNode root) {
        return fits(root, Long.MIN_VALUE, Long.MAX_VALUE);
    }

    private static boolean fits(TreeNode node, long above, long below) {
        return node == null || (above < node.value() && node.value() < below
                && fits(node.left(), above, node.value()) && fits(node.right(), node.value(), below));
    }
}
