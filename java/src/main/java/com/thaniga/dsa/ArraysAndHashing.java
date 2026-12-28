package com.thaniga.dsa;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public final class ArraysAndHashing {
    private ArraysAndHashing() { }

    /**
     * Two Sum: the positions of two numbers that add up to target, or an empty array.
     * Idea: for each number, ask whether the number it needs was already seen. A map answers in O(1).
     * Time O(n), space O(n).
     */
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> positionOf = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            Integer other = positionOf.get(target - nums[i]);
            if (other != null) {
                return new int[] {other, i};
            }
            positionOf.put(nums[i], i);
        }
        return new int[0];
    }

    /**
     * Group Anagrams. Idea: anagrams become the same text once their letters are sorted, so use that as the map key.
     * Time O(n * k log k) for n words of length k, space O(n * k).
     */
    public static Collection<List<String>> groupAnagrams(String[] words) {
        Map<String, List<String>> groups = new HashMap<>();
        for (String word : words) {
            char[] letters = word.toCharArray();
            Arrays.sort(letters);
            groups.computeIfAbsent(new String(letters), key -> new ArrayList<>()).add(word);
        }
        return groups.values();
    }

    /**
     * Product of Array Except Self, without division.
     * Idea: each answer is (product of everything on the left) * (product of everything on the right).
     * Time O(n), extra space O(1) besides the answer.
     */
    public static int[] productExceptSelf(int[] nums) {
        int[] answer = new int[nums.length];
        int left = 1;
        for (int i = 0; i < nums.length; i++) {
            answer[i] = left;
            left *= nums[i];
        }
        int right = 1;
        for (int i = nums.length - 1; i >= 0; i--) {
            answer[i] *= right;
            right *= nums[i];
        }
        return answer;
    }

    /**
     * Maximum Subarray (Kadane). Idea: a running sum below zero can only hurt what follows, so start again.
     * Time O(n), space O(1).
     */
    public static int maxSubarray(int[] nums) {
        int current = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            current = Math.max(nums[i], current + nums[i]);
            best = Math.max(best, current);
        }
        return best;
    }
}
