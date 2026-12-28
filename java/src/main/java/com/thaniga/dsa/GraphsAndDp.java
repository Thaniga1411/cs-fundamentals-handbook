package com.thaniga.dsa;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Queue;

public final class GraphsAndDp {
    private GraphsAndDp() { }

    /**
     * Number of Islands. Idea: each time unvisited land is found, count one island and flood all of it.
     * Time O(rows * columns), space O(rows * columns).
     */
    public static int islands(char[][] grid) {
        boolean[][] visited = new boolean[grid.length][grid.length == 0 ? 0 : grid[0].length];
        int count = 0;
        for (int row = 0; row < grid.length; row++) {
            for (int column = 0; column < grid[row].length; column++) {
                if (grid[row][column] == '1' && !visited[row][column]) {
                    count++;
                    flood(grid, visited, row, column);
                }
            }
        }
        return count;
    }

    // A queue instead of recursion, so a very large island can't overflow the call stack.
    private static void flood(char[][] grid, boolean[][] visited, int startRow, int startColumn) {
        int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
        Queue<int[]> queue = new ArrayDeque<>();
        queue.add(new int[] {startRow, startColumn});
        visited[startRow][startColumn] = true;
        while (!queue.isEmpty()) {
            int[] cell = queue.remove();
            for (int[] d : directions) {
                int row = cell[0] + d[0];
                int column = cell[1] + d[1];
                if (row >= 0 && row < grid.length && column >= 0 && column < grid[row].length
                        && grid[row][column] == '1' && !visited[row][column]) {
                    visited[row][column] = true;
                    queue.add(new int[] {row, column});
                }
            }
        }
    }

    /**
     * Course Schedule: can every course be finished? Each pair {a, b} means b must come before a.
     * Idea (Kahn): keep taking courses with nothing left to wait for. If some are never freed, there is a cycle.
     * Time O(courses + pairs), space O(courses + pairs).
     */
    public static boolean canFinish(int courses, int[][] prerequisites) {
        List<List<Integer>> unlocks = new ArrayList<>();
        for (int i = 0; i < courses; i++) {
            unlocks.add(new ArrayList<>());
        }
        int[] waitingFor = new int[courses];
        for (int[] pair : prerequisites) {
            unlocks.get(pair[1]).add(pair[0]);
            waitingFor[pair[0]]++;
        }
        Queue<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < courses; i++) {
            if (waitingFor[i] == 0) {
                ready.add(i);
            }
        }
        int finished = 0;
        while (!ready.isEmpty()) {
            finished++;
            for (int next : unlocks.get(ready.remove())) {
                if (--waitingFor[next] == 0) {
                    ready.add(next);
                }
            }
        }
        return finished == courses;
    }

    /**
     * Coin Change: the fewest coins that make amount, or -1.
     * Idea: best[a] = 1 + the smallest best[a - coin]. Always taking the biggest coin first can be wrong.
     * Time O(amount * coins), space O(amount).
     */
    public static int fewestCoins(int[] coins, int amount) {
        int impossible = amount + 1;
        int[] best = new int[amount + 1];
        Arrays.fill(best, impossible);
        best[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int coin : coins) {
                if (coin <= a) {
                    best[a] = Math.min(best[a], best[a - coin] + 1);
                }
            }
        }
        return best[amount] == impossible ? -1 : best[amount];
    }

    /**
     * Longest Common Subsequence. Idea: if the last letters match, take both; otherwise drop one and keep the better.
     * Time O(m * n), space O(m * n).
     */
    public static int longestCommon(String a, String b) {
        int[][] best = new int[a.length() + 1][b.length() + 1];
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                best[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                        ? best[i - 1][j - 1] + 1
                        : Math.max(best[i - 1][j], best[i][j - 1]);
            }
        }
        return best[a.length()][b.length()];
    }
}
