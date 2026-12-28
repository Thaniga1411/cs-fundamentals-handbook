package com.thaniga.dsa;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class PointersAndWindows {
    private PointersAndWindows() { }

    /**
     * 3Sum: every unique triple that adds up to zero.
     * Idea: sort, fix one number, then move two pointers inwards. Skip equal neighbours to avoid repeats.
     * Time O(n^2), extra space O(n) for the sorted copy.
     */
    public static List<List<Integer>> threeSum(int[] input) {
        int[] nums = input.clone();
        Arrays.sort(nums);
        List<List<Integer>> triples = new ArrayList<>();
        for (int i = 0; i < nums.length - 2 && nums[i] <= 0; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) {
                continue;
            }
            int left = i + 1;
            int right = nums.length - 1;
            while (left < right) {
                int sum = nums[i] + nums[left] + nums[right];
                if (sum < 0) {
                    left++;
                } else if (sum > 0) {
                    right--;
                } else {
                    triples.add(List.of(nums[i], nums[left], nums[right]));
                    left++;
                    while (left < right && nums[left] == nums[left - 1]) {
                        left++;
                    }
                }
            }
        }
        return triples;
    }

    /**
     * Container With Most Water. Idea: start at both ends and move the shorter wall,
     * because keeping it while the width shrinks can never give more water.
     * Time O(n), space O(1).
     */
    public static int mostWater(int[] heights) {
        int left = 0;
        int right = heights.length - 1;
        int best = 0;
        while (left < right) {
            best = Math.max(best, (right - left) * Math.min(heights[left], heights[right]));
            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }
        return best;
    }

    /**
     * Longest Substring Without Repeating Characters.
     * Idea: grow a window to the right. On a repeat, jump the start past the earlier copy.
     * Time O(n), space O(number of different characters).
     */
    public static int longestUnique(String text) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int start = 0;
        int best = 0;
        for (int end = 0; end < text.length(); end++) {
            Integer previous = lastSeen.put(text.charAt(end), end);
            if (previous != null) {
                start = Math.max(start, previous + 1); // never move the start backwards
            }
            best = Math.max(best, end - start + 1);
        }
        return best;
    }
}
