package com.thaniga.dsa;

import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.PriorityQueue;

public final class StacksAndSearch {
    private StacksAndSearch() { }

    /**
     * Valid Parentheses. Idea: the last bracket opened must be the first closed, which is what a stack does.
     * Time O(n), space O(n). ArrayDeque is preferred over the older Stack class.
     */
    public static boolean validBrackets(String text) {
        Map<Character, Character> openerOf = Map.of(')', '(', ']', '[', '}', '{');
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : text.toCharArray()) {
            Character opener = openerOf.get(c);
            if (opener == null) {
                stack.push(c);
            } else if (stack.isEmpty() || !stack.pop().equals(opener)) {
                return false;
            }
        }
        return stack.isEmpty();
    }

    /**
     * Daily Temperatures: how many days until a warmer one, or 0.
     * Idea: keep a stack of days still waiting. A warmer day answers every colder day on top.
     * Time O(n), because each day is pushed and popped at most once. Space O(n).
     */
    public static int[] daysUntilWarmer(int[] temperatures) {
        int[] answer = new int[temperatures.length];
        Deque<Integer> waiting = new ArrayDeque<>();
        for (int day = 0; day < temperatures.length; day++) {
            while (!waiting.isEmpty() && temperatures[waiting.peek()] < temperatures[day]) {
                int earlier = waiting.pop();
                answer[earlier] = day - earlier;
            }
            waiting.push(day);
        }
        return answer;
    }

    /**
     * Search in Rotated Sorted Array (all values different): the position of target, or -1.
     * Idea: one half is always in order. Check whether target lies in that half and drop the other.
     * Time O(log n), space O(1).
     */
    public static int searchRotated(int[] nums, int target) {
        int low = 0;
        int high = nums.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2; // (low + high) / 2 can overflow
            if (nums[mid] == target) {
                return mid;
            }
            boolean leftSorted = nums[low] <= nums[mid];
            boolean goLeft = leftSorted
                    ? nums[low] <= target && target < nums[mid]
                    : !(nums[mid] < target && target <= nums[high]);
            if (goLeft) {
                high = mid - 1;
            } else {
                low = mid + 1;
            }
        }
        return -1;
    }

    /**
     * Kth Largest Element. Idea: keep only the k largest in a min-heap, so the smallest of them is the answer.
     * Time O(n log k), space O(k).
     */
    public static int kthLargest(int[] nums, int k) {
        PriorityQueue<Integer> largest = new PriorityQueue<>();
        for (int n : nums) {
            largest.add(n);
            if (largest.size() > k) {
                largest.remove();
            }
        }
        return largest.element();
    }
}
