/**
 * Curated DSA Preparation Sheet Dataset
 * Topic-wise DSA problems with problem statements, starter codes, test cases, and solutions.
 */

export const DSA_TOPICS = [
  { id: 'arrays', name: 'Arrays & Hashing', icon: '🔢', count: 6 },
  { id: 'strings', name: 'Strings & Parsing', icon: '🔤', count: 5 },
  { id: 'two-pointers', name: 'Two Pointers & Sliding Window', icon: '🔀', count: 5 },
  { id: 'linked-list', name: 'Linked List', icon: '🔗', count: 5 },
  { id: 'recursion', name: 'Recursion & Backtracking', icon: '🔄', count: 4 },
  { id: 'stacks-queues', name: 'Stacks & Queues', icon: '🥞', count: 4 },
  { id: 'binary-search', name: 'Searching & Sorting', icon: '🔍', count: 5 },
  { id: 'trees', name: 'Trees & BST', icon: '🌳', count: 6 },
  { id: 'heaps', name: 'Heaps & Priority Queues', icon: '⛰️', count: 3 },
  { id: 'graphs', name: 'Graphs & DSU', icon: '🕸️', count: 5 },
  { id: 'dp', name: 'Dynamic Programming', icon: '📊', count: 6 },
  { id: 'bit-trie', name: 'Bit Manipulation & Tries', icon: '💡', count: 4 }
];

export const DSA_PROBLEMS = [
  // ARRAYS
  {
    id: 'dsa-1',
    topicId: 'arrays',
    title: 'Two Sum',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/two-sum/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    statement: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    exampleInput: 'nums = [2,7,11,15], target = 9',
    exampleOutput: '[0, 1]',
    explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
    testCases: [
      { input: '[2, 7, 11, 15], 9', expected: '[0, 1]' },
      { input: '[3, 2, 4], 6', expected: '[1, 2]' },
      { input: '[3, 3], 6', expected: '[0, 1]' }
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
    return [];
}`,
      python: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      cpp: `#include <vector>
#include <unordered_map>

std::vector<int> twoSum(std::vector<int>& nums, int target) {
    std::unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int diff = target - nums[i];
        if (map.find(diff) != map.end()) {
            return {map[diff], i};
        }
        map[nums[i]] = i;
    }
    return {};
}`,
      java: `import java.util.HashMap;

public int[] twoSum(int[] nums, int target) {
    HashMap<Integer, Integer> map = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int diff = target - nums[i];
        if (map.containsKey(diff)) {
            return new int[] { map.get(diff), i };
        }
        map.put(nums[i], i);
    }
    return new int[]{};
}`
    },
    hint: 'Use a Hash Map to store complement values (target - current element) and their indices in a single pass.'
  },
  {
    id: 'dsa-2',
    topicId: 'arrays',
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i-th\` day.

Find the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.`,
    exampleInput: 'prices = [7,1,5,3,6,4]',
    exampleOutput: '5',
    explanation: 'Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.',
    testCases: [
      { input: '[7, 1, 5, 3, 6, 4]', expected: '5' },
      { input: '[7, 6, 4, 3, 1]', expected: '0' }
    ],
    starterCode: {
      javascript: `function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (let price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}`,
      python: `def maxProfit(prices):
    min_price = float('inf')
    max_prof = 0
    for p in prices:
        min_price = min(min_price, p)
        max_prof = max(max_prof, p - min_price)
    return max_prof`
    },
    hint: 'Keep track of the minimum buy price seen so far and compute potential profit at each step.'
  },
  {
    id: 'dsa-3',
    topicId: 'arrays',
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/contains-duplicate/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    statement: `Given an integer array \`nums\`, return \`true\` if any value appears at least twice in the array, and return \`false\` if every element is distinct.`,
    exampleInput: 'nums = [1,2,3,1]',
    exampleOutput: 'true',
    testCases: [
      { input: '[1, 2, 3, 1]', expected: 'true' },
      { input: '[1, 2, 3, 4]', expected: 'false' }
    ],
    starterCode: {
      javascript: `function containsDuplicate(nums) {
    const set = new Set(nums);
    return set.size !== nums.length;
}`,
      python: `def containsDuplicate(nums):
    return len(set(nums)) != len(nums)`
    },
    hint: 'Use a Hash Set to check for duplicate entries in O(N) time.'
  },
  {
    id: 'dsa-4',
    topicId: 'arrays',
    title: 'Product of Array Except Self',
    difficulty: 'Medium',
    lcUrl: 'https://leetcode.com/problems/product-of-array-except-self/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

Must run in O(N) time and without using division.`,
    exampleInput: 'nums = [1,2,3,4]',
    exampleOutput: '[24,12,8,6]',
    testCases: [
      { input: '[1, 2, 3, 4]', expected: '[24, 12, 8, 6]' },
      { input: '[-1, 1, 0, -3, 3]', expected: '[0, 0, 9, 0, 0]' }
    ],
    starterCode: {
      javascript: `function productExceptSelf(nums) {
    const res = new Array(nums.length).fill(1);
    let prefix = 1;
    for (let i = 0; i < nums.length; i++) {
        res[i] = prefix;
        prefix *= nums[i];
    }
    let suffix = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
        res[i] *= suffix;
        suffix *= nums[i];
    }
    return res;
}`
    },
    hint: 'Pass through array from left to compute prefix products, then pass right to left for suffix products.'
  },
  {
    id: 'dsa-5',
    topicId: 'arrays',
    title: 'Maximum Subarray (Kadane\'s Algorithm)',
    difficulty: 'Medium',
    lcUrl: 'https://leetcode.com/problems/maximum-subarray/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `Given an integer array \`nums\`, find the subarray with the largest sum, and return its sum.`,
    exampleInput: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
    exampleOutput: '6',
    explanation: 'Subarray [4,-1,2,1] has the largest sum = 6.',
    testCases: [
      { input: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]', expected: '6' },
      { input: '[1]', expected: '1' },
      { input: '[5, 4, -1, 7, 8]', expected: '23' }
    ],
    starterCode: {
      javascript: `function maxSubArray(nums) {
    let maxSoFar = nums[0];
    let currentMax = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currentMax = Math.max(nums[i], currentMax + nums[i]);
        maxSoFar = Math.max(maxSoFar, currentMax);
    }
    return maxSoFar;
}`
    },
    hint: 'Kadane\'s Algorithm: Reset current sum to 0 whenever it becomes negative.'
  },

  // STRINGS
  {
    id: 'dsa-6',
    topicId: 'strings',
    title: 'Valid Anagram',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/valid-anagram/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.`,
    exampleInput: 's = "anagram", t = "nagaram"',
    exampleOutput: 'true',
    testCases: [
      { input: '"anagram", "nagaram"', expected: 'true' },
      { input: '"rat", "car"', expected: 'false' }
    ],
    starterCode: {
      javascript: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    for (let char of s) count[char] = (count[char] || 0) + 1;
    for (let char of t) {
        if (!count[char]) return false;
        count[char]--;
    }
    return true;
}`
    },
    hint: 'Count character frequencies using a fixed-size frequency array of 26 letters.'
  },
  {
    id: 'dsa-7',
    topicId: 'strings',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/valid-palindrome/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.`,
    exampleInput: 's = "A man, a plan, a canal: Panama"',
    exampleOutput: 'true',
    testCases: [
      { input: '"A man, a plan, a canal: Panama"', expected: 'true' },
      { input: '"race a car"', expected: 'false' }
    ],
    starterCode: {
      javascript: `function isPalindrome(s) {
    const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    let left = 0, right = clean.length - 1;
    while (left < right) {
        if (clean[left] !== clean[right]) return false;
        left++;
        right--;
    }
    return true;
}`
    },
    hint: 'Filter non-alphanumeric characters and use two pointers meeting in the middle.'
  },

  // TWO POINTERS
  {
    id: 'dsa-8',
    topicId: 'two-pointers',
    title: '3Sum',
    difficulty: 'Medium',
    lcUrl: 'https://leetcode.com/problems/3sum/',
    timeComplexity: 'O(N^2)',
    spaceComplexity: 'O(1)',
    statement: `Given an integer array nums, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.`,
    exampleInput: 'nums = [-1,0,1,2,-1,-4]',
    exampleOutput: '[[-1,-1,2],[-1,0,1]]',
    testCases: [
      { input: '[-1, 0, 1, 2, -1, -4]', expected: '[[-1,-1,2],[-1,0,1]]' }
    ],
    starterCode: {
      javascript: `function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const res = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        let left = i + 1, right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum === 0) {
                res.push([nums[i], nums[left], nums[right]]);
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                left++; right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return res;
}`
    },
    hint: 'Sort the array first. Iterate each element and solve 2Sum using two pointers for the remaining sub-array.'
  },
  {
    id: 'dsa-9',
    topicId: 'two-pointers',
    title: 'Container With Most Water',
    difficulty: 'Medium',
    lcUrl: 'https://leetcode.com/problems/container-with-most-water/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `You are given an integer array \`height\` of length \`n\`. Return the maximum amount of water a container can store.`,
    exampleInput: 'height = [1,8,6,2,5,4,8,3,7]',
    exampleOutput: '49',
    testCases: [
      { input: '[1, 8, 6, 2, 5, 4, 8, 3, 7]', expected: '49' },
      { input: '[1, 1]', expected: '1' }
    ],
    starterCode: {
      javascript: `function maxArea(height) {
    let max = 0, left = 0, right = height.length - 1;
    while (left < right) {
        const area = Math.min(height[left], height[right]) * (right - left);
        max = Math.max(max, area);
        if (height[left] < height[right]) left++;
        else right--;
    }
    return max;
}`
    },
    hint: 'Start with left=0 and right=end. Move whichever pointer has smaller height to maximize area.'
  },

  // LINKED LIST
  {
    id: 'dsa-10',
    topicId: 'linked-list',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/reverse-linked-list/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,
    exampleInput: 'head = [1,2,3,4,5]',
    exampleOutput: '[5,4,3,2,1]',
    testCases: [
      { input: '[1, 2, 3, 4, 5]', expected: '[5, 4, 3, 2, 1]' }
    ],
    starterCode: {
      javascript: `function reverseList(head) {
    let prev = null, curr = head;
    while (curr !== null) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`
    },
    hint: 'Maintain three pointers: prev, curr, and next.'
  },

  // TREES
  {
    id: 'dsa-11',
    topicId: 'trees',
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(H)',
    statement: `Given the root of a binary tree, return its maximum depth.`,
    exampleInput: 'root = [3,9,20,null,null,15,7]',
    exampleOutput: '3',
    testCases: [
      { input: '[3, 9, 20, null, null, 15, 7]', expected: '3' }
    ],
    starterCode: {
      javascript: `function maxDepth(root) {
    if (!root) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`
    },
    hint: 'Use simple DFS recursion: 1 + max(depth(left), depth(right)).'
  },

  // DYNAMIC PROGRAMMING
  {
    id: 'dsa-12',
    topicId: 'dp',
    title: 'Climbing Stairs',
    difficulty: 'Easy',
    lcUrl: 'https://leetcode.com/problems/climbing-stairs/',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    statement: `You are climbing a staircase. It takes \`n\` steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?`,
    exampleInput: 'n = 3',
    exampleOutput: '3',
    explanation: '1 step + 1 step + 1 step, 1 step + 2 steps, 2 steps + 1 step.',
    testCases: [
      { input: '2', expected: '2' },
      { input: '3', expected: '3' },
      { input: '5', expected: '8' }
    ],
    starterCode: {
      javascript: `function climbStairs(n) {
    if (n <= 2) return n;
    let prev2 = 1, prev1 = 2;
    for (let i = 3; i <= n; i++) {
        let curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`
    },
    hint: 'This problem maps directly to Fibonacci sequence: dp[i] = dp[i-1] + dp[i-2].'
  },
  {
    id: 'dsa-13',
    topicId: 'dp',
    title: 'Coin Change',
    difficulty: 'Medium',
    lcUrl: 'https://leetcode.com/problems/coin-change/',
    timeComplexity: 'O(Amount * N)',
    spaceComplexity: 'O(Amount)',
    statement: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\`. Return the fewest number of coins that you need to make up that amount. Return -1 if amount cannot be made.`,
    exampleInput: 'coins = [1,2,5], amount = 11',
    exampleOutput: '3',
    explanation: '11 = 5 + 5 + 1',
    testCases: [
      { input: '[1, 2, 5], 11', expected: '3' },
      { input: '[2], 3', expected: '-1' }
    ],
    starterCode: {
      javascript: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (let i = 1; i <= amount; i++) {
        for (let coin of coins) {
            if (i - coin >= 0) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}`
    },
    hint: 'Bottom-up DP: dp[i] represents min coins needed for amount i.'
  }
];
