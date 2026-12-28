package com.thaniga.dsa;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.thaniga.dsa.ListsAndTrees.ListNode;
import com.thaniga.dsa.ListsAndTrees.TreeNode;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;
import org.junit.jupiter.api.Test;

class DsaTest {

    private static int[] a(int... values) {
        return values;
    }

    @Test
    void twoSum() {
        assertArrayEquals(a(0, 1), ArraysAndHashing.twoSum(a(2, 7, 11, 15), 9));
        assertArrayEquals(a(0, 1), ArraysAndHashing.twoSum(a(3, 3), 6));
        assertArrayEquals(a(), ArraysAndHashing.twoSum(a(3, 1), 6));
    }

    @Test
    void groupAnagrams() {
        var groups = new HashSet<>(ArraysAndHashing.groupAnagrams(new String[] {"eat", "tea", "tan", "ate", "nat", "bat"}));
        assertEquals(Set.of(List.of("eat", "tea", "ate"), List.of("tan", "nat"), List.of("bat")), groups);
    }

    @Test
    void productExceptSelf() {
        assertArrayEquals(a(24, 12, 8, 6), ArraysAndHashing.productExceptSelf(a(1, 2, 3, 4)));
        assertArrayEquals(a(0, 0, 9, 0), ArraysAndHashing.productExceptSelf(a(-1, 3, 0, -3)));
    }

    @Test
    void maxSubarray() {
        assertEquals(6, ArraysAndHashing.maxSubarray(a(-2, 1, -3, 4, -1, 2, 1, -5, 4)));
        assertEquals(-1, ArraysAndHashing.maxSubarray(a(-3, -1, -2)));
    }

    @Test
    void threeSum() {
        assertEquals(List.of(List.of(-1, -1, 2), List.of(-1, 0, 1)), PointersAndWindows.threeSum(a(-1, 0, 1, 2, -1, -4)));
        assertEquals(List.of(List.of(0, 0, 0)), PointersAndWindows.threeSum(a(0, 0, 0, 0)));
        assertEquals(List.of(), PointersAndWindows.threeSum(a(1, 2)));
    }

    @Test
    void mostWater() {
        assertEquals(49, PointersAndWindows.mostWater(a(1, 8, 6, 2, 5, 4, 8, 3, 7)));
        assertEquals(1, PointersAndWindows.mostWater(a(1, 1)));
    }

    @Test
    void longestUnique() {
        assertEquals(3, PointersAndWindows.longestUnique("abcabcbb"));
        assertEquals(2, PointersAndWindows.longestUnique("abba"));
        assertEquals(0, PointersAndWindows.longestUnique(""));
    }

    @Test
    void validBrackets() {
        assertTrue(StacksAndSearch.validBrackets("{[()]}"));
        assertFalse(StacksAndSearch.validBrackets("([)]"));
        assertFalse(StacksAndSearch.validBrackets("("));
        assertFalse(StacksAndSearch.validBrackets(")"));
    }

    @Test
    void daysUntilWarmer() {
        assertArrayEquals(a(1, 1, 4, 2, 1, 1, 0, 0), StacksAndSearch.daysUntilWarmer(a(73, 74, 75, 71, 69, 72, 76, 73)));
    }

    @Test
    void searchRotatedFindsEveryValueAtEveryRotation() {
        int[] sorted = a(1, 3, 5, 7, 9, 11);
        for (int shift = 0; shift < sorted.length; shift++) {
            int[] rotated = new int[sorted.length];
            for (int i = 0; i < sorted.length; i++) {
                rotated[(i + shift) % sorted.length] = sorted[i];
            }
            for (int i = 0; i < rotated.length; i++) {
                assertEquals(i, StacksAndSearch.searchRotated(rotated, rotated[i]));
            }
            assertEquals(-1, StacksAndSearch.searchRotated(rotated, 4));
        }
    }

    @Test
    void kthLargestMatchesSorting() {
        int[] nums = new Random(42).ints(200, -50, 50).toArray();
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        for (int k = 1; k <= nums.length; k++) {
            assertEquals(sorted[nums.length - k], StacksAndSearch.kthLargest(nums, k));
        }
    }

    @Test
    void linkedLists() {
        ListNode reversed = ListsAndTrees.reverse(new ListNode(1, new ListNode(2, new ListNode(3, null))));
        assertEquals(3, reversed.value);
        assertEquals(2, reversed.next.value);
        assertEquals(1, reversed.next.next.value);
        assertNull(reversed.next.next.next);
        assertNull(ListsAndTrees.reverse(null));

        ListNode tail = new ListNode(3, null);
        ListNode head = new ListNode(1, new ListNode(2, tail));
        assertFalse(ListsAndTrees.hasCycle(head));
        tail.next = head.next;
        assertTrue(ListsAndTrees.hasCycle(head));
    }

    @Test
    void trees() {
        var good = new TreeNode(5, new TreeNode(3, null, null), new TreeNode(8, new TreeNode(6, null, null), null));
        assertEquals(List.of(List.of(5), List.of(3, 8), List.of(6)), ListsAndTrees.levels(good));
        assertEquals(List.of(), ListsAndTrees.levels(null));
        assertTrue(ListsAndTrees.isSearchTree(good));
        // 4 is smaller than its parent 8, but it is on the right side of 5.
        var bad = new TreeNode(5, new TreeNode(3, null, null), new TreeNode(8, new TreeNode(4, null, null), null));
        assertFalse(ListsAndTrees.isSearchTree(bad));
    }

    @Test
    void islands() {
        assertEquals(3, GraphsAndDp.islands(new char[][] {"11000".toCharArray(), "11000".toCharArray(),
                "00100".toCharArray(), "00011".toCharArray()}));
        assertEquals(0, GraphsAndDp.islands(new char[][] {}));
    }

    @Test
    void canFinish() {
        assertTrue(GraphsAndDp.canFinish(3, new int[][] {{1, 0}, {2, 1}}));
        assertFalse(GraphsAndDp.canFinish(3, new int[][] {{1, 0}, {0, 1}}));
    }

    @Test
    void fewestCoins() {
        assertEquals(3, GraphsAndDp.fewestCoins(a(1, 2, 5), 11));
        assertEquals(2, GraphsAndDp.fewestCoins(a(1, 3, 4), 6)); // biggest coin first would need 3
        assertEquals(-1, GraphsAndDp.fewestCoins(a(2), 3));
        assertEquals(0, GraphsAndDp.fewestCoins(a(2), 0));
    }

    @Test
    void longestCommon() {
        assertEquals(3, GraphsAndDp.longestCommon("abcde", "ace"));
        assertEquals(0, GraphsAndDp.longestCommon("abc", "xyz"));
    }
}
