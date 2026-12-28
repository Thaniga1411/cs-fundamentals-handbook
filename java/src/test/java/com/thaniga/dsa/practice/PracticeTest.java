package com.thaniga.dsa.practice;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

@Tag("practice")
class PracticeTest {

    @Test
    void exercise1ContainsDuplicate() {
        assertTrue(Practice.containsDuplicate(new int[] {1, 2, 3, 1}));
        assertFalse(Practice.containsDuplicate(new int[] {1, 2, 3}));
        assertFalse(Practice.containsDuplicate(new int[] {}));
    }

    @Test
    void exercise2IsAnagram() {
        assertTrue(Practice.isAnagram("listen", "silent"));
        assertFalse(Practice.isAnagram("rat", "car"));
        assertFalse(Practice.isAnagram("aab", "ab"));
    }

    @Test
    void exercise3MaxProfit() {
        assertEquals(5, Practice.maxProfit(new int[] {7, 1, 5, 3, 6, 4}));
        assertEquals(0, Practice.maxProfit(new int[] {7, 6, 4}));
        assertEquals(0, Practice.maxProfit(new int[] {}));
    }

    @Test
    void exercise4IsPalindrome() {
        assertTrue(Practice.isPalindrome("A man, a plan, a canal: Panama"));
        assertTrue(Practice.isPalindrome(" "));
        assertFalse(Practice.isPalindrome("0P"));
    }

    @Test
    void exercise5BinarySearch() {
        int[] sorted = {-3, 0, 4, 9, 12};
        for (int i = 0; i < sorted.length; i++) {
            assertEquals(i, Practice.binarySearch(sorted, sorted[i]));
        }
        assertEquals(-1, Practice.binarySearch(sorted, 5));
        assertEquals(-1, Practice.binarySearch(new int[] {}, 5));
    }
}
