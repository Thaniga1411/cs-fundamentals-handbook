package com.thaniga.dsa.practice;
import java.util.HashSet;

/**
 * Exercises to solve yourself. Replace each "throw" line with your own code, then run the tests:
 * mvn test -Dskip.group=none -Dtest=PracticeTest
 */
public final class Practice {
    private Practice() { }

    /** 1. Return true if any number appears more than once. Hint: a HashSet. Aim for O(n). */
    public static boolean containsDuplicate(int[] nums) {
        HashSet<Integer> seen = new HashSet<>();
        for (int num : nums) {
            if (!seen.add(num)) return true;
        }
        return false;
    }

    /** 2. Return true if both words use the same letters the same number of times. Hint: count the letters. */
    public static boolean isAnagram(String a, String b) {
        if (a.length() != b.length()) return false;
        int[] counts = new int[Character.MAX_VALUE + 1];
        for (int i = 0; i < a.length(); i++) {
            counts[a.charAt(i)]++;
            counts[b.charAt(i)]--;
        }
        for (int count : counts) if (count != 0) return false;
        return true;
    }

    /** 3. The best profit from buying once and selling later, or 0. Hint: remember the lowest price so far. */
    public static int maxProfit(int[] prices) {
        int min = Integer.MAX_VALUE;
        int best = 0;
        for (int price : prices) {
            min = Math.min(min, price);
            best = Math.max(best, price - min);
        }
        return best;
    }

    /** 4. Return true if the text reads the same both ways, ignoring case and anything that isn't a letter or digit. */
    public static boolean isPalindrome(String text) {
        int left = 0, right = text.length() - 1;
        while (left < right) {
            char l = text.charAt(left), r = text.charAt(right);
            if (!Character.isLetterOrDigit(l)) { left++; continue; }
            if (!Character.isLetterOrDigit(r)) { right--; continue; }
            if (Character.toLowerCase(l) != Character.toLowerCase(r)) return false;
            left++;
            right--;
        }
        return true;
    }

    /** 5. The position of target in a sorted array, or -1. Hint: binary search. Aim for O(log n). */
    public static int binarySearch(int[] sorted, int target) {
        int low = 0, high = sorted.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            if (sorted[mid] == target) return mid;
            if (sorted[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }
}
