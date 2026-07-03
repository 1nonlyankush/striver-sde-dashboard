/* ==========================================================================
   Striver A2Z DSA Tracker — Application Logic
   Pure vanilla JS. No frameworks, no build step, no network calls.
   Everything persists to localStorage and works fully offline.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. RAW PROBLEM DATA
   Format per row: [topic, subtopic, name, difficulty, platform, link]
   -------------------------------------------------------------------------- */
const RAW_PROBLEMS = [
['Learn the Basics','Basics','User Input / Output','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/c-input-output/'],
['Learn the Basics','Basics','Data Types','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/data-types-in-c/'],
['Learn the Basics','Basics','If Else statements','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/decision-making-c-cpp-else-if-nested-if-else/'],
['Learn the Basics','Basics','Switch Statement','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/switch-statement-cpp/'],
['Learn the Basics','Basics','What are arrays, strings?','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/arrays-in-c-cpp/'],
['Learn the Basics','Basics','For loops','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/loops-in-c-and-cpp/'],
['Learn the Basics','Basics','While loops','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/loops-in-c-and-cpp/'],
['Learn the Basics','Basics','Functions','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/functions-in-c/'],
['Learn the Basics','Basics','Time Complexity','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/time-complexity-analysis/'],
['Learn the Basics','Patterns','Pattern 1 - Right Triangle','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Patterns','Pattern 2 - Inverted Right Triangle','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Patterns','Pattern 3 - Pyramid','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Patterns','Pattern 4 - Diamond','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Patterns','Pattern 5 - Butterfly','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Patterns','Pattern 6 - Number Pyramid','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/pattern-programs-in-cpp/'],
['Learn the Basics','Basic Maths','Count Digits','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/count-digits-in-a-number/'],
['Learn the Basics','Basic Maths','Reverse a Number','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/reverse-digits-number/'],
['Learn the Basics','Basic Maths','Check Palindrome Number','Easy','LeetCode','https://leetcode.com/problems/palindrome-number/'],
['Learn the Basics','Basic Maths','GCD Or HCF','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/gcd-two-numbers/'],
['Learn the Basics','Basic Maths','Armstrong Numbers','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/armstrong-numbers/'],
['Learn the Basics','Basic Maths','Print all Divisors','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/find-divisors-of-a-number-in-cpp/'],
['Learn the Basics','Basic Maths','Check for Prime','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/c-program-to-check-prime-number/'],
['Learn the Basics','Recursion Basic','Recursive Implementation of atoi()','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/write-your-own-atoi/'],
['Learn the Basics','Recursion Basic','Pow(n,x)','Medium','LeetCode','https://leetcode.com/problems/powx-n/'],
['Learn the Basics','Recursion Basic','Count Good numbers','Medium','LeetCode','https://leetcode.com/problems/count-good-numbers/'],
['Learn the Basics','Recursion Basic','Sort a stack using recursion','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/sort-a-stack-using-recursion/'],
['Learn the Basics','Recursion Basic','Reverse a stack using recursion','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/reverse-a-stack-using-recursion/'],
['Learn the Basics','Hashing','Number of Distinct Values','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/count-distinct-elements-in-an-array/'],
['Sorting Techniques','Sorting','Selection Sort','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/selection-sort/'],
['Sorting Techniques','Sorting','Bubble Sort','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/bubble-sort/'],
['Sorting Techniques','Sorting','Insertion Sort','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/insertion-sort/'],
['Sorting Techniques','Sorting','Merge Sort','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/merge-sort/'],
['Sorting Techniques','Sorting','Recursive Bubble Sort','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/recursive-bubble-sort/'],
['Sorting Techniques','Sorting','Recursive Insertion Sort','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/recursive-insertion-sort/'],
['Sorting Techniques','Sorting','Quick Sort','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/quick-sort/'],
['Arrays','Easy','Largest Element in an Array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/largest-element-in-array/'],
['Arrays','Easy','Second Largest Element without sorting','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/find-second-largest-element-array/'],
['Arrays','Easy','Check if array is sorted','Easy','LeetCode','https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/'],
['Arrays','Easy','Remove duplicates from Sorted array','Easy','LeetCode','https://leetcode.com/problems/remove-duplicates-from-sorted-array/'],
['Arrays','Easy','Left Rotate array by one','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/rotate-array-by-one/'],
['Arrays','Easy','Left rotate array by D places','Easy','LeetCode','https://leetcode.com/problems/rotate-array/'],
['Arrays','Easy','Move Zeros to end','Easy','LeetCode','https://leetcode.com/problems/move-zeroes/'],
['Arrays','Easy','Linear Search','Easy','LeetCode','https://leetcode.com/problems/binary-search/'],
['Arrays','Easy','Find the Union of two sorted arrays','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/union-of-two-arrays/'],
['Arrays','Easy','Find missing number in an array','Easy','LeetCode','https://leetcode.com/problems/missing-number/'],
['Arrays','Easy','Maximum Consecutive Ones','Easy','LeetCode','https://leetcode.com/problems/max-consecutive-ones/'],
['Arrays','Easy','Find the number that appears once, rest twice','Easy','LeetCode','https://leetcode.com/problems/single-number/'],
['Arrays','Easy','Longest subarray with given sum K (positives)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/longest-sub-array-sum-k/'],
['Arrays','Easy','Longest subarray with sum K (positives and negatives)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/longest-sub-array-sum-k/'],
['Arrays','Medium','2Sum Problem','Easy','LeetCode','https://leetcode.com/problems/two-sum/'],
['Arrays','Medium','Sort an array of 0s, 1s, 2s','Medium','LeetCode','https://leetcode.com/problems/sort-colors/'],
['Arrays','Medium','Majority Element (>n/2 times)','Easy','LeetCode','https://leetcode.com/problems/majority-element/'],
['Arrays','Medium',"Kadane's Algorithm, maximum subarray sum",'Medium','LeetCode','https://leetcode.com/problems/maximum-subarray/'],
['Arrays','Medium','Print subarray with maximum subarray sum','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/maximum-subarray-sum/'],
['Arrays','Medium','Stock Buy and Sell','Easy','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'],
['Arrays','Medium','Rearrange Array Elements by Sign','Medium','LeetCode','https://leetcode.com/problems/rearrange-array-elements-by-sign/'],
['Arrays','Medium','Next Permutation','Medium','LeetCode','https://leetcode.com/problems/next-permutation/'],
['Arrays','Medium','Leaders in an Array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/leaders-in-an-array/'],
['Arrays','Medium','Longest Consecutive Sequence','Medium','LeetCode','https://leetcode.com/problems/longest-consecutive-sequence/'],
['Arrays','Medium','Set Matrix Zeros','Medium','LeetCode','https://leetcode.com/problems/set-matrix-zeroes/'],
['Arrays','Medium','Rotate Matrix by 90 degrees','Medium','LeetCode','https://leetcode.com/problems/rotate-image/'],
['Arrays','Medium','Print the matrix in spiral manner','Medium','LeetCode','https://leetcode.com/problems/spiral-matrix/'],
['Arrays','Medium','Count subarrays with given sum (only positive)','Medium','LeetCode','https://leetcode.com/problems/subarray-sum-equals-k/'],
['Arrays','Hard',"Pascal's Triangle",'Easy','LeetCode','https://leetcode.com/problems/pascals-triangle/'],
['Arrays','Hard','Majority Element (n/3 times)','Medium','LeetCode','https://leetcode.com/problems/majority-element-ii/'],
['Arrays','Hard','3-Sum Problem','Medium','LeetCode','https://leetcode.com/problems/3sum/'],
['Arrays','Hard','4-Sum Problem','Medium','LeetCode','https://leetcode.com/problems/4sum/'],
['Arrays','Hard','Largest Subarray with 0 Sum','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/largest-subarray-with-0-sum/'],
['Arrays','Hard','Count number of subarrays with xor K','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/count-subarrays-xor-k/'],
['Arrays','Hard','Merge Overlapping Subintervals','Medium','LeetCode','https://leetcode.com/problems/merge-intervals/'],
['Arrays','Hard','Merge two sorted arrays without extra space','Hard','LeetCode','https://leetcode.com/problems/merge-sorted-array/'],
['Arrays','Hard','Find repeating and missing number','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/find-a-repeating-and-a-missing-number/'],
['Arrays','Hard','Count Inversions','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/inversion-of-array/'],
['Arrays','Hard','Reverse Pairs','Hard','LeetCode','https://leetcode.com/problems/reverse-pairs/'],
['Arrays','Hard','Maximum Product Subarray','Medium','LeetCode','https://leetcode.com/problems/maximum-product-subarray/'],
['Binary Search','1D BS','Binary Search','Easy','LeetCode','https://leetcode.com/problems/binary-search/'],
['Binary Search','1D BS','Implement Lower Bound','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implement-lower-bound/'],
['Binary Search','1D BS','Implement Upper Bound','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implementing-upper-bound/'],
['Binary Search','1D BS','Search Insert Position','Easy','LeetCode','https://leetcode.com/problems/search-insert-position/'],
['Binary Search','1D BS','Floor and Ceil in Sorted Array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/floor-and-ceil-from-a-sorted-array/'],
['Binary Search','1D BS','First and Last Occurrence in array','Medium','LeetCode','https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/'],
['Binary Search','1D BS','Count occurrences in a sorted array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/count-number-of-occurrences-in-a-sorted-array/'],
['Binary Search','1D BS','Search in Rotated Sorted Array I','Medium','LeetCode','https://leetcode.com/problems/search-in-rotated-sorted-array/'],
['Binary Search','1D BS','Search in Rotated Sorted Array II','Medium','LeetCode','https://leetcode.com/problems/search-in-rotated-sorted-array-ii/'],
['Binary Search','1D BS','Find minimum in Rotated Sorted Array','Medium','LeetCode','https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/'],
['Binary Search','1D BS','Find how many times array is rotated','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-rotation-count-rotated-sorted-array/'],
['Binary Search','1D BS','Single Element in Sorted Array','Medium','LeetCode','https://leetcode.com/problems/single-element-in-a-sorted-array/'],
['Binary Search','BS on Answer','Find peak element','Medium','LeetCode','https://leetcode.com/problems/find-peak-element/'],
['Binary Search','BS on Answer','Square root of a number','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/square-root-of-an-integer/'],
['Binary Search','BS on Answer','Find Nth root of a number','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/nth-root-of-a-number/'],
['Binary Search','BS on Answer','Koko Eating Bananas','Medium','LeetCode','https://leetcode.com/problems/koko-eating-bananas/'],
['Binary Search','BS on Answer','Minimum days to make M bouquets','Medium','LeetCode','https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/'],
['Binary Search','BS on Answer','Smallest Divisor','Medium','LeetCode','https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/'],
['Binary Search','BS on Answer','Capacity to Ship Packages','Medium','LeetCode','https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/'],
['Binary Search','BS on Answer','Kth Missing Positive Number','Easy','LeetCode','https://leetcode.com/problems/kth-missing-positive-number/'],
['Binary Search','BS on Answer','Aggressive Cows','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/aggressive-cows/'],
['Binary Search','BS on Answer','Book Allocation Problem','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/allocate-minimum-number-of-pages/'],
['Binary Search','BS on Answer','Split array - Largest Sum','Hard','LeetCode','https://leetcode.com/problems/split-array-largest-sum/'],
['Binary Search','BS on Answer',"Painter's Partition",'Hard','GeeksforGeeks','https://www.geeksforgeeks.org/the-painters-partition-problem/'],
['Binary Search','BS on Answer','Minimize Max Distance to Gas Station','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/minimize-maximum-distance-between-gas-stations/'],
['Binary Search','BS on Answer','Median of Two Sorted Arrays','Hard','LeetCode','https://leetcode.com/problems/median-of-two-sorted-arrays/'],
['Binary Search','BS on Answer','Kth element of two sorted arrays','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/k-th-element-of-two-sorted-array/'],
['Binary Search','2D BS','Row with maximum 1s','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/row-with-max-1s/'],
['Binary Search','2D BS','Search in a 2D matrix','Medium','LeetCode','https://leetcode.com/problems/search-a-2d-matrix/'],
['Binary Search','2D BS','Search in row and column wise sorted matrix','Medium','LeetCode','https://leetcode.com/problems/search-a-2d-matrix-ii/'],
['Binary Search','2D BS','Find peak element (2D Matrix)','Hard','LeetCode','https://leetcode.com/problems/find-a-peak-element-ii/'],
['Binary Search','2D BS','Median in a row-wise sorted Matrix','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/find-median-row-wise-sorted-matrix/'],
['Strings','Basic','Remove outermost Parenthesis','Easy','LeetCode','https://leetcode.com/problems/remove-outermost-parentheses/'],
['Strings','Basic','Reverse Words in a String','Medium','LeetCode','https://leetcode.com/problems/reverse-words-in-a-string/'],
['Strings','Basic','Largest odd number in a string','Easy','LeetCode','https://leetcode.com/problems/largest-odd-number-in-string/'],
['Strings','Basic','Longest Common Prefix','Easy','LeetCode','https://leetcode.com/problems/longest-common-prefix/'],
['Strings','Basic','Isomorphic Strings','Easy','LeetCode','https://leetcode.com/problems/isomorphic-strings/'],
['Strings','Basic','Check whether one string is a rotation of another','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/a-program-to-check-if-strings-are-rotations-of-each-other/'],
['Strings','Basic','Check if two strings are anagram','Easy','LeetCode','https://leetcode.com/problems/valid-anagram/'],
['Strings','Medium','Sort Characters by Frequency','Medium','LeetCode','https://leetcode.com/problems/sort-characters-by-frequency/'],
['Strings','Medium','Maximum Nesting Depth of Parenthesis','Easy','LeetCode','https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/'],
['Strings','Medium','Roman Number to Integer','Easy','LeetCode','https://leetcode.com/problems/roman-to-integer/'],
['Strings','Medium','Integer to Roman','Medium','LeetCode','https://leetcode.com/problems/integer-to-roman/'],
['Strings','Medium','Implement Atoi','Medium','LeetCode','https://leetcode.com/problems/string-to-integer-atoi/'],
['Strings','Medium','Count Number of Substrings','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/count-number-of-substrings-with-exactly-k-distinct-characters/'],
['Strings','Medium','Longest Palindromic Substring','Medium','LeetCode','https://leetcode.com/problems/longest-palindromic-substring/'],
['Strings','Medium','Sum of Beauty of all Substring','Medium','LeetCode','https://leetcode.com/problems/sum-of-beauty-of-all-substrings/'],
['Strings','Medium','Reverse Every Word in String','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/reverse-words-in-a-given-string/'],
['Linked List','1D LL','Introduction to LinkedList','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/linked-list-set-1-introduction/'],
['Linked List','1D LL','Insert node at head/tail of LinkedList','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/linked-list-set-2-inserting-a-node/'],
['Linked List','1D LL','Delete a given Node','Medium','LeetCode','https://leetcode.com/problems/delete-node-in-a-linked-list/'],
['Linked List','1D LL','Find Length of LinkedList','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/find-length-of-a-linked-list/'],
['Linked List','1D LL','Search an element in LL','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/search-an-element-in-a-linked-list/'],
['Linked List','DLL','Introduction to DLL','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/doubly-linked-list/'],
['Linked List','DLL','Insert a node in DLL','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/doubly-linked-list-set-1-introduction-and-insertion/'],
['Linked List','DLL','Delete node from DLL','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/delete-a-node-in-a-doubly-linked-list/'],
['Linked List','DLL','Reverse a DLL','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/reverse-a-doubly-linked-list/'],
['Linked List','Medium LL','Middle of a LinkedList','Easy','LeetCode','https://leetcode.com/problems/middle-of-the-linked-list/'],
['Linked List','Medium LL','Reverse a LinkedList','Easy','LeetCode','https://leetcode.com/problems/reverse-linked-list/'],
['Linked List','Medium LL','Detect a loop in LL','Easy','LeetCode','https://leetcode.com/problems/linked-list-cycle/'],
['Linked List','Medium LL','Find starting point of Loop in LL','Medium','LeetCode','https://leetcode.com/problems/linked-list-cycle-ii/'],
['Linked List','Medium LL','Length of Loop in LL','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-length-of-loop/'],
['Linked List','Medium LL','Check if LL is palindrome','Easy','LeetCode','https://leetcode.com/problems/palindrome-linked-list/'],
['Linked List','Medium LL','Segregate odd and even nodes','Medium','LeetCode','https://leetcode.com/problems/odd-even-linked-list/'],
['Linked List','Medium LL','Remove Nth node from back','Medium','LeetCode','https://leetcode.com/problems/remove-nth-node-from-end-of-list/'],
['Linked List','Medium LL','Delete middle node of LL','Medium','LeetCode','https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/'],
['Linked List','Medium LL','Sort a LinkedList','Medium','LeetCode','https://leetcode.com/problems/sort-list/'],
['Linked List','Medium LL','Sort LL of 0s, 1s, 2s','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/sort-a-linked-list-of-0s-1s-or-2s/'],
['Linked List','Medium LL','Find Intersection Point of Y LL','Easy','LeetCode','https://leetcode.com/problems/intersection-of-two-linked-lists/'],
['Linked List','Medium LL','Add 1 to a number in LL','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/add-1-number-represented-linked-list/'],
['Linked List','Medium LL','Add two numbers in LL','Medium','LeetCode','https://leetcode.com/problems/add-two-numbers/'],
['Linked List','Hard LL','Reverse LL in group of given size K','Hard','LeetCode','https://leetcode.com/problems/reverse-nodes-in-k-group/'],
['Linked List','Hard LL','Rotate a LinkedList','Medium','LeetCode','https://leetcode.com/problems/rotate-list/'],
['Linked List','Hard LL','Flattening of LinkedList','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/flatten-a-multi-level-linked-list/'],
['Linked List','Hard LL','Clone a LinkedList with random pointer','Hard','LeetCode','https://leetcode.com/problems/copy-list-with-random-pointer/'],
['Linked List','Hard LL','Merge two sorted LinkedLists','Easy','LeetCode','https://leetcode.com/problems/merge-two-sorted-lists/'],
['Linked List','Hard LL','Merge K sorted lists','Hard','LeetCode','https://leetcode.com/problems/merge-k-sorted-lists/'],
['Recursion','PatternWise','Subset Sums','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/subset-sums/'],
['Recursion','PatternWise','Subsets II','Medium','LeetCode','https://leetcode.com/problems/subsets-ii/'],
['Recursion','PatternWise','Combination Sum','Medium','LeetCode','https://leetcode.com/problems/combination-sum/'],
['Recursion','PatternWise','Combination Sum II','Medium','LeetCode','https://leetcode.com/problems/combination-sum-ii/'],
['Recursion','PatternWise','Palindrome Partitioning','Medium','LeetCode','https://leetcode.com/problems/palindrome-partitioning/'],
['Recursion','PatternWise','Kth Permutation Sequence','Hard','LeetCode','https://leetcode.com/problems/permutation-sequence/'],
['Recursion','Hard','Print all Permutations of a String/Array','Medium','LeetCode','https://leetcode.com/problems/permutations/'],
['Recursion','Hard','N Queens Problem','Hard','LeetCode','https://leetcode.com/problems/n-queens/'],
['Recursion','Hard','Sudoku Solver','Hard','LeetCode','https://leetcode.com/problems/sudoku-solver/'],
['Recursion','Hard','M Coloring Problem','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/m-coloring-problem/'],
['Recursion','Hard','Rat in a Maze','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/rat-in-a-maze-problem/'],
['Recursion','Hard','Word Break','Medium','LeetCode','https://leetcode.com/problems/word-break/'],
['Recursion','Hard','Expression Add Operators','Hard','LeetCode','https://leetcode.com/problems/expression-add-operators/'],
['Bit Manipulation','Basic','Introduction to Bit Manipulation','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/bitwise-operators-in-c-cpp/'],
['Bit Manipulation','Basic','Check if the i-th Bit is Set/Unset','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/check-whether-k-th-bit-set-not/'],
['Bit Manipulation','Basic','Check if a Number is Odd or Even','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/c-program-to-find-whether-a-no-is-power-of-two/'],
['Bit Manipulation','Basic','Check if a number is power of 2','Easy','LeetCode','https://leetcode.com/problems/power-of-two/'],
['Bit Manipulation','Basic','Count the number of set bits','Easy','LeetCode','https://leetcode.com/problems/number-of-1-bits/'],
['Bit Manipulation','Basic','Set/Unset the rightmost unset bit','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/set-rightmost-unset-bit/'],
['Bit Manipulation','Basic','Swap two numbers','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/swap-two-numbers-without-using-temporary-variable/'],
['Bit Manipulation','Basic','Divide two integers without using multiplication, division','Medium','LeetCode','https://leetcode.com/problems/divide-two-integers/'],
['Bit Manipulation','Interview','Count number of bits to be flipped','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/count-number-of-bits-to-be-flipped-to-convert-a-to-b/'],
['Bit Manipulation','Interview','Find the number that appears odd number of times','Easy','LeetCode','https://leetcode.com/problems/single-number/'],
['Bit Manipulation','Interview','Power Set','Medium','LeetCode','https://leetcode.com/problems/subsets/'],
['Bit Manipulation','Interview','Find XOR of numbers from L to R','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-xor-of-numbers-from-l-to-r/'],
['Bit Manipulation','Interview','Find the two numbers appearing odd number of times','Medium','LeetCode','https://leetcode.com/problems/single-number-iii/'],
['Bit Manipulation','Advanced Maths','Print Prime Factors','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/prime-factorization-using-sieve/'],
['Bit Manipulation','Advanced Maths','All Divisors of a Number','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/find-divisors-of-a-number-in-cpp/'],
['Bit Manipulation','Advanced Maths','Sieve of Eratosthenes','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/sieve-of-eratosthenes/'],
['Bit Manipulation','Advanced Maths','Power(n,x)','Medium','LeetCode','https://leetcode.com/problems/powx-n/'],
['Stack and Queue','Learning','Implement Stack using Arrays','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implement-stack-using-array/'],
['Stack and Queue','Learning','Implement Queue using Arrays','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implement-queue-using-array/'],
['Stack and Queue','Learning','Implement Stack using Queue','Medium','LeetCode','https://leetcode.com/problems/implement-stack-using-queues/'],
['Stack and Queue','Learning','Implement Queue using Stack','Easy','LeetCode','https://leetcode.com/problems/implement-queue-using-stacks/'],
['Stack and Queue','Learning','Implement stack using Linked List','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implement-a-stack-using-singly-linked-list/'],
['Stack and Queue','Learning','Implement queue using Linked List','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/implementation-queue-linked-list/'],
['Stack and Queue','Learning','Check for balanced parenthesis','Easy','LeetCode','https://leetcode.com/problems/valid-parentheses/'],
['Stack and Queue','Learning','Implement Min Stack','Medium','LeetCode','https://leetcode.com/problems/min-stack/'],
['Stack and Queue','Prefix/Infix/Postfix','Infix to Postfix','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/stack-set-2-infix-to-postfix/'],
['Stack and Queue','Prefix/Infix/Postfix','Prefix to Infix','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/prefix-infix-conversion/'],
['Stack and Queue','Prefix/Infix/Postfix','Postfix to Prefix','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/postfix-prefix-conversion/'],
['Stack and Queue','Prefix/Infix/Postfix','Infix to Prefix','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/infix-prefix-conversion/'],
['Stack and Queue','Monotonic Stack/Queue','Next Greater Element','Easy','LeetCode','https://leetcode.com/problems/next-greater-element-i/'],
['Stack and Queue','Monotonic Stack/Queue','Next Greater Element 2','Medium','LeetCode','https://leetcode.com/problems/next-greater-element-ii/'],
['Stack and Queue','Monotonic Stack/Queue','Next Smaller Element','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/next-smaller-element/'],
['Stack and Queue','Monotonic Stack/Queue','Number of NGEs to the right','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/number-of-nges-to-the-right/'],
['Stack and Queue','Monotonic Stack/Queue','Trapping Rainwater','Hard','LeetCode','https://leetcode.com/problems/trapping-rain-water/'],
['Stack and Queue','Monotonic Stack/Queue','Sum of subarray minimum','Hard','LeetCode','https://leetcode.com/problems/sum-of-subarray-minimums/'],
['Stack and Queue','Monotonic Stack/Queue','Asteroid Collision','Medium','LeetCode','https://leetcode.com/problems/asteroid-collision/'],
['Stack and Queue','Monotonic Stack/Queue','Sum of subarray ranges','Medium','LeetCode','https://leetcode.com/problems/sum-of-subarray-ranges/'],
['Stack and Queue','Monotonic Stack/Queue','Remove k Digits','Medium','LeetCode','https://leetcode.com/problems/remove-k-digits/'],
['Stack and Queue','Monotonic Stack/Queue','Largest rectangle in a histogram','Hard','LeetCode','https://leetcode.com/problems/largest-rectangle-in-histogram/'],
['Stack and Queue','Monotonic Stack/Queue','Maximal Rectangles','Hard','LeetCode','https://leetcode.com/problems/maximal-rectangle/'],
['Stack and Queue','Monotonic Stack/Queue','Sliding Window maximum','Hard','LeetCode','https://leetcode.com/problems/sliding-window-maximum/'],
['Stack and Queue','Implementation','Stock span problem','Medium','LeetCode','https://leetcode.com/problems/online-stock-span/'],
['Stack and Queue','Implementation','The Celebrity Problem','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/the-celebrity-problem/'],
['Stack and Queue','Implementation','LRU cache','Hard','LeetCode','https://leetcode.com/problems/lru-cache/'],
['Stack and Queue','Implementation','LFU cache','Hard','LeetCode','https://leetcode.com/problems/lfu-cache/'],
['Sliding Window & Two Pointer','Medium','Longest Substring Without Repeating Characters','Medium','LeetCode','https://leetcode.com/problems/longest-substring-without-repeating-characters/'],
['Sliding Window & Two Pointer','Medium','Max Consecutive Ones III','Medium','LeetCode','https://leetcode.com/problems/max-consecutive-ones-iii/'],
['Sliding Window & Two Pointer','Medium','Fruit Into Baskets','Medium','LeetCode','https://leetcode.com/problems/fruit-into-baskets/'],
['Sliding Window & Two Pointer','Medium','Longest repeating character replacement','Medium','LeetCode','https://leetcode.com/problems/longest-repeating-character-replacement/'],
['Sliding Window & Two Pointer','Medium','Binary subarray with sum','Medium','LeetCode','https://leetcode.com/problems/binary-subarrays-with-sum/'],
['Sliding Window & Two Pointer','Medium','Count number of nice subarrays','Medium','LeetCode','https://leetcode.com/problems/count-number-of-nice-subarrays/'],
['Sliding Window & Two Pointer','Medium','Number of substring containing all three characters','Medium','LeetCode','https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/'],
['Sliding Window & Two Pointer','Medium','Maximum point you can obtain from cards','Medium','LeetCode','https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/'],
['Sliding Window & Two Pointer','Hard','Longest Substring with At Most K Distinct Characters','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/longest-substring-with-at-most-k-distinct-characters/'],
['Sliding Window & Two Pointer','Hard','Subarray with k different integers','Hard','LeetCode','https://leetcode.com/problems/subarrays-with-k-different-integers/'],
['Sliding Window & Two Pointer','Hard','Minimum Window Substring','Hard','LeetCode','https://leetcode.com/problems/minimum-window-substring/'],
['Sliding Window & Two Pointer','Hard','Minimum window subsequence','Hard','LeetCode','https://leetcode.com/problems/minimum-window-subsequence/'],
['Heaps','Learning','Introduction to Priority Queues','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/priority-queue-set-1-introduction/'],
['Heaps','Learning','Min Heap and Max Heap Implementation','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/binary-heap/'],
['Heaps','Learning','Check if an array represents a min-heap','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/check-array-represents-min-heap/'],
['Heaps','Learning','Convert min Heap to max Heap','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/convert-min-heap-to-max-heap/'],
['Heaps','Medium','Kth largest element in an array','Easy','LeetCode','https://leetcode.com/problems/kth-largest-element-in-an-array/'],
['Heaps','Medium','Kth smallest element in an array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/kth-smallest-largest-element-in-unsorted-array/'],
['Heaps','Medium','Sort a nearly sorted array','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/nearly-sorted-algorithm/'],
['Heaps','Medium','K closest points to origin','Medium','LeetCode','https://leetcode.com/problems/k-closest-points-to-origin/'],
['Heaps','Medium','Top K Frequent Elements','Medium','LeetCode','https://leetcode.com/problems/top-k-frequent-elements/'],
['Heaps','Hard','Two Sum Less Than K','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/maximum-sum-pair-less-sum/'],
['Heaps','Hard','Find median from data stream','Hard','LeetCode','https://leetcode.com/problems/find-median-from-data-stream/'],
['Heaps','Hard','Merge K Sorted Arrays','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/merge-k-sorted-arrays/'],
['Heaps','Hard','Kth largest element in a stream','Easy','LeetCode','https://leetcode.com/problems/kth-largest-element-in-a-stream/'],
['Heaps','Hard','Maximum Sum Combination','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/maximum-sum-combinations-two-arrays/'],
['Heaps','Hard','Minimum Cost of ropes','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/minimum-cost-of-ropes/'],
['Heaps','Hard','Reorganize Strings','Medium','LeetCode','https://leetcode.com/problems/reorganize-string/'],
['Greedy Algorithms','Easy','Assign Cookies','Easy','LeetCode','https://leetcode.com/problems/assign-cookies/'],
['Greedy Algorithms','Easy','Fractional Knapsack Problem','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/fractional-knapsack-problem/'],
['Greedy Algorithms','Easy','Minimum number of coins','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-minimum-number-of-coins-that-make-a-change/'],
['Greedy Algorithms','Easy','Lemonade Change','Easy','LeetCode','https://leetcode.com/problems/lemonade-change/'],
['Greedy Algorithms','Medium','Valid Parenthesis String','Medium','LeetCode','https://leetcode.com/problems/valid-parenthesis-string/'],
['Greedy Algorithms','Medium','N meetings in one room','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/n-meetings-in-one-room/'],
['Greedy Algorithms','Medium','Jump Game','Medium','LeetCode','https://leetcode.com/problems/jump-game/'],
['Greedy Algorithms','Medium','Jump Game II','Medium','LeetCode','https://leetcode.com/problems/jump-game-ii/'],
['Greedy Algorithms','Medium','Minimum number of platforms required','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/minimum-number-platforms-required-railwaybus-station/'],
['Greedy Algorithms','Medium','Job sequencing Problem','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/job-sequencing-problem/'],
['Greedy Algorithms','Medium','Candy','Hard','LeetCode','https://leetcode.com/problems/candy/'],
['Greedy Algorithms','Medium','Program for Shortest Job First','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/program-for-shortest-job-first-sjf-scheduling-set-1-non-preemptive/'],
['Greedy Algorithms','Medium','Insert Interval','Medium','LeetCode','https://leetcode.com/problems/insert-interval/'],
['Greedy Algorithms','Medium','Merge Intervals','Medium','LeetCode','https://leetcode.com/problems/merge-intervals/'],
['Greedy Algorithms','Medium','Non-overlapping Intervals','Medium','LeetCode','https://leetcode.com/problems/non-overlapping-intervals/'],
['Binary Trees','Traversals','Introduction to Trees','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/binary-tree-data-structure/'],
['Binary Trees','Traversals','Preorder Traversal','Easy','LeetCode','https://leetcode.com/problems/binary-tree-preorder-traversal/'],
['Binary Trees','Traversals','Inorder Traversal','Easy','LeetCode','https://leetcode.com/problems/binary-tree-inorder-traversal/'],
['Binary Trees','Traversals','Postorder Traversal','Easy','LeetCode','https://leetcode.com/problems/binary-tree-postorder-traversal/'],
['Binary Trees','Traversals','Level order Traversal','Medium','LeetCode','https://leetcode.com/problems/binary-tree-level-order-traversal/'],
['Binary Trees','Traversals','Iterative Preorder Traversal','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/iterative-preorder-traversal-of-a-binary-tree/'],
['Binary Trees','Traversals','Iterative Inorder Traversal','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/inorder-tree-traversal-without-recursion/'],
['Binary Trees','Traversals','Postorder Traversal using 2 stacks','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/iterative-postorder-traversal-using-two-stacks/'],
['Binary Trees','Traversals','Postorder Traversal using 1 stack','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/iterative-postorder-traversal-using-stack/'],
['Binary Trees','Traversals','Preorder, Inorder, Postorder in a single traversal','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/preorder-inorder-postorder-single-traversal/'],
['Binary Trees','Medium','Height of a Binary Tree','Easy','LeetCode','https://leetcode.com/problems/maximum-depth-of-binary-tree/'],
['Binary Trees','Medium','Check if Binary tree is height-balanced','Easy','LeetCode','https://leetcode.com/problems/balanced-binary-tree/'],
['Binary Trees','Medium','Diameter of Binary Tree','Easy','LeetCode','https://leetcode.com/problems/diameter-of-binary-tree/'],
['Binary Trees','Medium','Maximum path sum','Hard','LeetCode','https://leetcode.com/problems/binary-tree-maximum-path-sum/'],
['Binary Trees','Medium','Check if two trees are identical','Easy','LeetCode','https://leetcode.com/problems/same-tree/'],
['Binary Trees','Medium','Zig Zag Traversal','Medium','LeetCode','https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/'],
['Binary Trees','Medium','Boundary Traversal','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/boundary-traversal-of-binary-tree/'],
['Binary Trees','Medium','Vertical Order Traversal','Medium','LeetCode','https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/'],
['Binary Trees','Medium','Top View of Binary Tree','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/print-nodes-top-view-binary-tree/'],
['Binary Trees','Medium','Bottom View of Binary Tree','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/print-nodes-bottom-view-binary-tree/'],
['Binary Trees','Medium','Right/Left View of Binary Tree','Easy','LeetCode','https://leetcode.com/problems/binary-tree-right-side-view/'],
['Binary Trees','Medium','Symmetric Binary Tree','Easy','LeetCode','https://leetcode.com/problems/symmetric-tree/'],
['Binary Trees','Hard','Root to Node Path','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/print-path-root-node-path-array/'],
['Binary Trees','Hard','LCA in Binary Tree','Medium','LeetCode','https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/'],
['Binary Trees','Hard','Maximum width of Binary Tree','Medium','LeetCode','https://leetcode.com/problems/maximum-width-of-binary-tree/'],
['Binary Trees','Hard','Children Sum Property','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/check-for-children-sum-property-in-a-binary-tree/'],
['Binary Trees','Hard','Print all nodes at distance K','Medium','LeetCode','https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/'],
['Binary Trees','Hard','Minimum time to burn a Binary Tree','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/burn-a-tree-starting-from-a-leaf-node/'],
['Binary Trees','Hard','Count total Nodes in a COMPLETE Binary Tree','Medium','LeetCode','https://leetcode.com/problems/count-complete-tree-nodes/'],
['Binary Trees','Hard','Requirements needed to construct a Unique Binary Tree','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/types-of-binary-tree/'],
['Binary Trees','Hard','Construct Binary Tree from Preorder and Inorder','Medium','LeetCode','https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/'],
['Binary Trees','Hard','Construct Binary Tree from Postorder and Inorder','Medium','LeetCode','https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/'],
['Binary Trees','Hard','Serialize and deserialize Binary Tree','Hard','LeetCode','https://leetcode.com/problems/serialize-and-deserialize-binary-tree/'],
['Binary Trees','Hard','Morris Traversal','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/morris-traversal-tree-without-recursion-without-stack/'],
['Binary Trees','Hard','Flatten Binary Tree to LinkedList','Medium','LeetCode','https://leetcode.com/problems/flatten-binary-tree-to-linked-list/'],
['Binary Search Trees','Concept','Introduction to Binary Search Tree','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/binary-search-tree-data-structure/'],
['Binary Search Trees','Concept','Search in a BST','Easy','LeetCode','https://leetcode.com/problems/search-in-a-binary-search-tree/'],
['Binary Search Trees','Concept','Find Min/Max in BST','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/find-the-minimum-and-maximum-element-in-a-binary-search-tree/'],
['Binary Search Trees','Practice','Ceil in a BST','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/ceil-in-a-binary-search-tree/'],
['Binary Search Trees','Practice','Floor in a BST','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/floor-in-a-binary-search-tree/'],
['Binary Search Trees','Practice','Insert a given Node in BST','Medium','LeetCode','https://leetcode.com/problems/insert-into-a-binary-search-tree/'],
['Binary Search Trees','Practice','Delete a Node in BST','Medium','LeetCode','https://leetcode.com/problems/delete-node-in-a-bst/'],
['Binary Search Trees','Practice','Kth Smallest/Largest Element in BST','Medium','LeetCode','https://leetcode.com/problems/kth-smallest-element-in-a-bst/'],
['Binary Search Trees','Practice','Check if a tree is a BST or BT','Medium','LeetCode','https://leetcode.com/problems/validate-binary-search-tree/'],
['Binary Search Trees','Practice','LCA in a Binary Search Tree','Easy','LeetCode','https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/'],
['Binary Search Trees','Practice','Construct a BST from a preorder traversal','Medium','LeetCode','https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/'],
['Binary Search Trees','Practice','Inorder Successor/Predecessor in BST','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/inorder-successor-in-binary-search-tree/'],
['Binary Search Trees','Hard','Merge two BSTs','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/merge-two-balanced-binary-search-trees/'],
['Binary Search Trees','Hard','Two Sum in BST','Easy','LeetCode','https://leetcode.com/problems/two-sum-iv-input-is-a-bst/'],
['Binary Search Trees','Hard','Recover BST with two nodes swapped','Hard','LeetCode','https://leetcode.com/problems/recover-binary-search-tree/'],
['Binary Search Trees','Hard','Largest BST in Binary Tree','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/find-the-largest-subtree-in-a-tree-that-is-also-a-bst/'],
['Graphs','Learning','Graph and types','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/graph-and-its-representations/'],
['Graphs','Learning','Graph Representation in C++','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/graph-and-its-representations/'],
['Graphs','Learning','BFS','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/'],
['Graphs','Learning','DFS','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/'],
['Graphs','Learning','Number of provinces','Medium','LeetCode','https://leetcode.com/problems/number-of-provinces/'],
['Graphs','Learning','Connected Components in Matrix','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-the-number-of-islands/'],
['Graphs','Learning','Rotten Oranges','Medium','LeetCode','https://leetcode.com/problems/rotting-oranges/'],
['Graphs','Learning','Flood Fill','Easy','LeetCode','https://leetcode.com/problems/flood-fill/'],
['Graphs','Learning','Cycle Detection in unweighted undirected graph (BFS)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/detect-cycle-undirected-graph/'],
['Graphs','Learning','Cycle Detection in unweighted undirected graph (DFS)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/detect-cycle-undirected-graph/'],
['Graphs','Learning','0/1 Matrix (BFS)','Medium','LeetCode','https://leetcode.com/problems/01-matrix/'],
['Graphs','Learning','Surrounded Regions','Medium','LeetCode','https://leetcode.com/problems/surrounded-regions/'],
['Graphs','Learning','Number of Enclaves','Medium','LeetCode','https://leetcode.com/problems/number-of-enclaves/'],
['Graphs','Learning','Number of Distinct Islands','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/find-number-of-distinct-islands/'],
['Graphs','Learning','Bipartite Graph (BFS)','Medium','LeetCode','https://leetcode.com/problems/is-graph-bipartite/'],
['Graphs','Learning','Cycle Detection in directed graph (DFS)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/detect-cycle-in-a-graph/'],
['Graphs','Topo Sort','Topological Sort (DFS)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/topological-sorting/'],
['Graphs','Topo Sort',"Kahn's Algorithm (BFS Topo Sort)",'Medium','GeeksforGeeks','https://www.geeksforgeeks.org/topological-sorting-indegree-based-solution/'],
['Graphs','Topo Sort','Cycle Detection in directed graph (BFS)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/detect-cycle-in-a-directed-graph-using-bfs/'],
['Graphs','Topo Sort','Course Schedule I and II','Medium','LeetCode','https://leetcode.com/problems/course-schedule/'],
['Graphs','Topo Sort','Find eventual safe states','Medium','LeetCode','https://leetcode.com/problems/find-eventual-safe-states/'],
['Graphs','Topo Sort','Alien Dictionary','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/given-sorted-dictionary-find-precedence-characters/'],
['Graphs','Shortest Path','Shortest Path in UG with unit weights','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/shortest-path-unweighted-graph/'],
['Graphs','Shortest Path','Shortest Path in DAG','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/shortest-path-for-directed-acyclic-graphs/'],
['Graphs','Shortest Path',"Dijkstra's Algorithm",'Medium','GeeksforGeeks','https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/'],
['Graphs','Shortest Path','Shortest path in a binary maze','Medium','LeetCode','https://leetcode.com/problems/shortest-path-in-binary-matrix/'],
['Graphs','Shortest Path','Path with minimum effort','Medium','LeetCode','https://leetcode.com/problems/path-with-minimum-effort/'],
['Graphs','Shortest Path','Cheapest flights within K stops','Medium','LeetCode','https://leetcode.com/problems/cheapest-flights-within-k-stops/'],
['Graphs','Shortest Path','Number of ways to arrive at destination','Medium','LeetCode','https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/'],
['Graphs','Shortest Path','Bellman Ford Algorithm','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/'],
['Graphs','Shortest Path','Floyd Warshall Algorithm','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/'],
['Graphs','Shortest Path','Find the City With the Smallest Number of Neighbors','Medium','LeetCode','https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/'],
['Graphs','MST',"Minimum Spanning Tree - Prim's Algorithm",'Medium','GeeksforGeeks','https://www.geeksforgeeks.org/prims-minimum-spanning-tree-mst-greedy-algo-5/'],
['Graphs','MST','Disjoint Set (Union by rank & path compression)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/union-find/'],
['Graphs','MST',"Kruskal's Algorithm",'Medium','GeeksforGeeks','https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/'],
['Graphs','MST','Number of operations to make network connected','Medium','LeetCode','https://leetcode.com/problems/number-of-operations-to-make-network-connected/'],
['Graphs','MST','Most stones removed with same row or column','Medium','LeetCode','https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/'],
['Graphs','MST','Accounts Merge','Medium','LeetCode','https://leetcode.com/problems/accounts-merge/'],
['Graphs','MST','Number of island II','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/union-find-applications-number-of-islands-ii/'],
['Graphs','MST','Making a Large Island','Hard','LeetCode','https://leetcode.com/problems/making-a-large-island/'],
['Graphs','MST','Swim in Rising Water','Hard','LeetCode','https://leetcode.com/problems/swim-in-rising-water/'],
['Graphs','Advanced',"Strongly Connected Components - Kosaraju's Algorithm",'Hard','GeeksforGeeks','https://www.geeksforgeeks.org/strongly-connected-components/'],
['Graphs','Advanced','Bridges in Graph','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/bridge-in-a-graph/'],
['Graphs','Advanced','Articulation Point in Graph','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/articulation-points-or-cut-vertices-in-a-graph/'],
['Graphs','Advanced',"Kosaraju's vs Tarjan's Algorithm",'Hard','GeeksforGeeks','https://www.geeksforgeeks.org/tarjan-algorithm-find-strongly-connected-components/'],
['Dynamic Programming','Intro','Introduction to DP','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/dynamic-programming/'],
['Dynamic Programming','1D','Climbing Stars','Easy','LeetCode','https://leetcode.com/problems/climbing-stairs/'],
['Dynamic Programming','1D','Frog Jump','Easy','GeeksforGeeks','https://www.geeksforgeeks.org/geek-jump/'],
['Dynamic Programming','1D','Frog Jump with k distances','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/minimal-cost-to-reach-end-of-array-in-k-jumps/'],
['Dynamic Programming','1D','Maximum sum of non-adjacent elements','Medium','LeetCode','https://leetcode.com/problems/house-robber/'],
['Dynamic Programming','1D','House Robber II','Medium','LeetCode','https://leetcode.com/problems/house-robber-ii/'],
['Dynamic Programming','2D/3D & Grids',"Ninja's Training",'Medium','GeeksforGeeks','https://www.geeksforgeeks.org/geek-training/'],
['Dynamic Programming','2D/3D & Grids','Grid Unique Paths','Medium','LeetCode','https://leetcode.com/problems/unique-paths/'],
['Dynamic Programming','2D/3D & Grids','Grid Unique Paths 2','Medium','LeetCode','https://leetcode.com/problems/unique-paths-ii/'],
['Dynamic Programming','2D/3D & Grids','Minimum path sum in Grid','Medium','LeetCode','https://leetcode.com/problems/minimum-path-sum/'],
['Dynamic Programming','2D/3D & Grids','Triangle','Medium','LeetCode','https://leetcode.com/problems/triangle/'],
['Dynamic Programming','2D/3D & Grids','Minimum/Maximum Falling Path Sum','Medium','LeetCode','https://leetcode.com/problems/minimum-falling-path-sum/'],
['Dynamic Programming','2D/3D & Grids','3-d DP Ninja and his friends','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/cherry-pickup/'],
['Dynamic Programming','Subsequences','Subset Sum equal to target','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/subset-sum-problem/'],
['Dynamic Programming','Subsequences','Partition Equal Subset Sum','Medium','LeetCode','https://leetcode.com/problems/partition-equal-subset-sum/'],
['Dynamic Programming','Subsequences','Partition Set Into 2 Subsets With Min Absolute Sum Diff','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/minimum-sum-partition/'],
['Dynamic Programming','Subsequences','Count Subsets with Sum K','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/perfect-sum-problem/'],
['Dynamic Programming','Subsequences','Count Partitions with Given Difference','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/partitions-with-given-difference/'],
['Dynamic Programming','Subsequences','0/1 Knapsack','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/'],
['Dynamic Programming','Subsequences','Minimum Coins','Medium','LeetCode','https://leetcode.com/problems/coin-change/'],
['Dynamic Programming','Subsequences','Target Sum','Medium','LeetCode','https://leetcode.com/problems/target-sum/'],
['Dynamic Programming','Subsequences','Coin Change 2','Medium','LeetCode','https://leetcode.com/problems/coin-change-ii/'],
['Dynamic Programming','Subsequences','Unbounded Knapsack','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/unbounded-knapsack-repetition-items-allowed/'],
['Dynamic Programming','Subsequences','Rod Cutting Problem','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/cutting-a-rod-dp-13/'],
['Dynamic Programming','LCS','Longest Common Subsequence','Medium','LeetCode','https://leetcode.com/problems/longest-common-subsequence/'],
['Dynamic Programming','LCS','Print Longest Common Subsequence','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/printing-longest-common-subsequence/'],
['Dynamic Programming','LCS','Longest Common Substring','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/longest-common-substring-dp-29/'],
['Dynamic Programming','LCS','Longest Palindromic Subsequence','Medium','LeetCode','https://leetcode.com/problems/longest-palindromic-subsequence/'],
['Dynamic Programming','LCS','Minimum insertions to make string palindrome','Hard','LeetCode','https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/'],
['Dynamic Programming','LCS','Minimum Insertions/Deletions to Convert String','Hard','LeetCode','https://leetcode.com/problems/delete-operation-for-two-strings/'],
['Dynamic Programming','LCS','Shortest Common Supersequence','Hard','LeetCode','https://leetcode.com/problems/shortest-common-supersequence/'],
['Dynamic Programming','LCS','Distinct Subsequences','Hard','LeetCode','https://leetcode.com/problems/distinct-subsequences/'],
['Dynamic Programming','LCS','Edit Distance','Hard','LeetCode','https://leetcode.com/problems/edit-distance/'],
['Dynamic Programming','LCS','Wildcard Matching','Hard','LeetCode','https://leetcode.com/problems/wildcard-matching/'],
['Dynamic Programming','Stocks','Best Time to Buy and Sell Stock','Easy','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock/'],
['Dynamic Programming','Stocks','Buy and Sell Stock II','Medium','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/'],
['Dynamic Programming','Stocks','Buy and Sell Stock III','Hard','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/'],
['Dynamic Programming','Stocks','Buy and Sell Stock IV','Hard','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/'],
['Dynamic Programming','Stocks','Buy and Sell Stocks With Cooldown','Medium','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/'],
['Dynamic Programming','Stocks','Buy and Sell Stocks With Transaction Fee','Medium','LeetCode','https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/'],
['Dynamic Programming','LIS','Longest Increasing Subsequence','Medium','LeetCode','https://leetcode.com/problems/longest-increasing-subsequence/'],
['Dynamic Programming','LIS','Printing Longest Increasing Subsequence','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/printing-longest-increasing-subsequence/'],
['Dynamic Programming','LIS','Largest Divisible Subset','Medium','LeetCode','https://leetcode.com/problems/largest-divisible-subset/'],
['Dynamic Programming','LIS','Longest String Chain','Medium','LeetCode','https://leetcode.com/problems/longest-string-chain/'],
['Dynamic Programming','LIS','Longest Bitonic Subsequence','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/longest-bitonic-subsequence-dp-15/'],
['Dynamic Programming','LIS','Number of Longest Increasing Subsequences','Hard','LeetCode','https://leetcode.com/problems/number-of-longest-increasing-subsequence/'],
['Dynamic Programming','MCM/Partition','Matrix Chain Multiplication','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/'],
['Dynamic Programming','MCM/Partition','Minimum Cost to Cut the Stick','Hard','LeetCode','https://leetcode.com/problems/minimum-cost-to-cut-a-stick/'],
['Dynamic Programming','MCM/Partition','Burst Balloons','Hard','LeetCode','https://leetcode.com/problems/burst-balloons/'],
['Dynamic Programming','MCM/Partition','Evaluate Boolean Expression to True','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/boolean-parenthesization-problem-dp-37/'],
['Dynamic Programming','MCM/Partition','Palindrome Partitioning II','Hard','LeetCode','https://leetcode.com/problems/palindrome-partitioning-ii/'],
['Dynamic Programming','MCM/Partition','Partition Array for Maximum Sum','Medium','LeetCode','https://leetcode.com/problems/partition-array-for-maximum-sum/'],
['Dynamic Programming','Square/Misc DP',"Maximum Rectangle Area with all 1's",'Hard','LeetCode','https://leetcode.com/problems/maximal-rectangle/'],
['Dynamic Programming','Square/Misc DP','Count Square Submatrices with All Ones','Medium','LeetCode','https://leetcode.com/problems/count-square-submatrices-with-all-ones/'],
['Dynamic Programming','Square/Misc DP','Maximal Square','Medium','LeetCode','https://leetcode.com/problems/maximal-square/'],
['Tries','Basic','Implement TRIE (Insert, Search, StartsWith)','Medium','LeetCode','https://leetcode.com/problems/implement-trie-prefix-tree/'],
['Tries','Basic','Implement Trie II (Prefix Count)','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/trie-insert-and-search/'],
['Tries','Problems','Longest String with All Prefixes','Medium','LeetCode','https://leetcode.com/problems/longest-word-with-all-prefixes/'],
['Tries','Problems','Number of Distinct Substrings in a String','Medium','GeeksforGeeks','https://www.geeksforgeeks.org/count-of-distinct-substrings-of-a-string-using-suffix-trie/'],
['Tries','Problems','Maximum XOR of Two Numbers in an Array','Medium','LeetCode','https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/'],
['Tries','Problems','Maximum XOR With an Element From Array','Hard','LeetCode','https://leetcode.com/problems/maximum-xor-with-an-element-from-array/'],
['Strings (Hard)','Hard','Minimum characters added to make string palindrome','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/minimum-characters-added-front-make-string-palindrome/'],
['Strings (Hard)','Hard','Check for Anagrams','Easy','LeetCode','https://leetcode.com/problems/valid-anagram/'],
['Strings (Hard)','Hard','Count and Say','Medium','LeetCode','https://leetcode.com/problems/count-and-say/'],
['Strings (Hard)','Hard','Compare Version Numbers','Medium','LeetCode','https://leetcode.com/problems/compare-version-numbers/'],
['Strings (Hard)','Pattern Matching','Z-Function','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/'],
['Strings (Hard)','Pattern Matching','KMP algo / LPS array','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/'],
['Strings (Hard)','Pattern Matching','Shortest Palindrome','Hard','LeetCode','https://leetcode.com/problems/shortest-palindrome/'],
['Strings (Hard)','Pattern Matching','Count palindromic Substrings','Medium','LeetCode','https://leetcode.com/problems/palindromic-substrings/'],
['Strings (Hard)','Pattern Matching','Rabin Karp Algorithm','Hard','GeeksforGeeks','https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/']
];

/* --------------------------------------------------------------------------
   2. STORAGE
   -------------------------------------------------------------------------- */
const STORAGE_KEY = 'a2z_dsa_tracker_v1';

function defaultProgress() {
  return {
    status: 'not-started', // not-started | attempted | solved
    dateSolved: '',         // YYYY-MM-DD
    timeTaken: '',           // minutes
    rev1: false, rev1Date: '',
    rev2: false, rev2Date: '',
    rev3: false, rev3Date: '',
    notes: '',
    favorite: false
  };
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load progress', e);
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (e) {
    console.error('Failed to save progress', e);
    showToast('Could not save — storage may be full.', 'danger');
  }
}

/* --------------------------------------------------------------------------
   3. STATE
   -------------------------------------------------------------------------- */
const PROBLEMS = RAW_PROBLEMS.map((row, idx) => ({
  id: 'p' + (idx + 1),
  sn: idx + 1,
  topic: row[0],
  sub: row[1],
  name: row[2],
  diff: row[3],
  plat: row[4],
  link: row[5]
}));

const TOPICS = [...new Set(PROBLEMS.map(p => p.topic))];

const state = {
  progress: loadProgress(),
  filters: { search: '', topic: '', diff: '', status: '', fav: '' },
  currentView: 'dashboard'
};

function getProgress(id) {
  if (!state.progress[id]) state.progress[id] = defaultProgress();
  return state.progress[id];
}

/* --------------------------------------------------------------------------
   4. DATE HELPERS
   -------------------------------------------------------------------------- */
function todayStr() {
  return fmtDate(new Date());
}
function fmtDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return fmtDate(d);
}
function daysBetween(a, b) {
  const d1 = new Date(a + 'T00:00:00');
  const d2 = new Date(b + 'T00:00:00');
  return Math.round((d2 - d1) / 86400000);
}

/* --------------------------------------------------------------------------
   5. DERIVED STATS
   -------------------------------------------------------------------------- */
function computeStats() {
  let solved = 0, attempted = 0;
  const byDate = {}; // date -> [names]
  PROBLEMS.forEach(p => {
    const pr = state.progress[p.id];
    if (!pr) return;
    if (pr.status === 'solved') {
      solved++;
      if (pr.dateSolved) {
        if (!byDate[pr.dateSolved]) byDate[pr.dateSolved] = [];
        byDate[pr.dateSolved].push(p.name);
      }
    } else if (pr.status === 'attempted') {
      attempted++;
    }
  });
  const total = PROBLEMS.length;
  const remaining = total - solved - attempted;

  const today = todayStr();
  const solvedToday = (byDate[today] || []).length;

  // week (last 7 days incl today)
  let solvedWeek = 0, solvedMonth = 0;
  const now = new Date();
  Object.keys(byDate).forEach(dateStr => {
    const diff = daysBetween(dateStr, today);
    if (diff >= 0 && diff < 7) solvedWeek += byDate[dateStr].length;
    const d = new Date(dateStr + 'T00:00:00');
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) {
      solvedMonth += byDate[dateStr].length;
    }
  });

  // streaks
  const solvedDates = Object.keys(byDate).sort();
  let longestStreak = 0, currentStreak = 0;
  if (solvedDates.length) {
    let run = 1;
    longestStreak = 1;
    for (let i = 1; i < solvedDates.length; i++) {
      if (daysBetween(solvedDates[i - 1], solvedDates[i]) === 1) {
        run++;
      } else {
        run = 1;
      }
      if (run > longestStreak) longestStreak = run;
    }
    // current streak: walk back from today or yesterday
    const dateSet = new Set(solvedDates);
    let cursor = dateSet.has(today) ? today : addDays(today, -1);
    if (dateSet.has(cursor)) {
      currentStreak = 0;
      while (dateSet.has(cursor)) {
        currentStreak++;
        cursor = addDays(cursor, -1);
      }
    } else {
      currentStreak = 0;
    }
  }

  // average per day / study days / hours / best day
  const studyDays = solvedDates.length;
  const totalSolvedWithDate = solvedDates.reduce((a, d) => a + byDate[d].length, 0);
  const avgPerDay = studyDays ? (totalSolvedWithDate / studyDays) : 0;
  let bestDay = null, bestCount = 0;
  solvedDates.forEach(d => {
    if (byDate[d].length > bestCount) { bestCount = byDate[d].length; bestDay = d; }
  });
  let totalMinutes = 0;
  PROBLEMS.forEach(p => {
    const pr = state.progress[p.id];
    if (pr && pr.status === 'solved' && pr.timeTaken) totalMinutes += Number(pr.timeTaken) || 0;
  });

  return {
    total, solved, attempted, remaining,
    pct: total ? Math.round((solved / total) * 1000) / 10 : 0,
    solvedToday, solvedWeek, solvedMonth,
    currentStreak, longestStreak,
    byDate, studyDays, avgPerDay,
    bestDay, bestCount,
    totalHours: Math.round((totalMinutes / 60) * 10) / 10
  };
}

function computeTopicStats() {
  return TOPICS.map(topic => {
    const items = PROBLEMS.filter(p => p.topic === topic);
    let solved = 0;
    items.forEach(p => {
      const pr = state.progress[p.id];
      if (pr && pr.status === 'solved') solved++;
    });
    const total = items.length;
    return { topic, total, solved, remaining: total - solved, pct: total ? Math.round((solved / total) * 100) : 0 };
  });
}

/* --------------------------------------------------------------------------
   6. RENDER — DASHBOARD
   -------------------------------------------------------------------------- */
function renderDashboard() {
  const s = computeStats();
  $('#statTotal').textContent = s.total;
  $('#statSolved').textContent = s.solved;
  $('#statSolvedPct').textContent = s.pct + '% complete';
  $('#statAttempted').textContent = s.attempted;
  $('#statRemaining').textContent = s.remaining;
  $('#statLongestStreak').textContent = s.longestStreak;
  $('#statToday').textContent = s.solvedToday;
  $('#statWeek').textContent = s.solvedWeek;
  $('#statMonth').textContent = s.solvedMonth;
  $('#progressBarPct').textContent = s.pct + '%';
  $('#progressFill').style.width = s.pct + '%';
  $('#sidebarStreak').textContent = s.currentStreak + (s.currentStreak === 1 ? ' day' : ' days');

  // ring
  const circumference = 2 * Math.PI * 50;
  const ring = $('#ringProgress');
  const offset = circumference - (s.pct / 100) * circumference;
  ring.setAttribute('stroke-dasharray', circumference.toFixed(2));
  ring.setAttribute('stroke-dashoffset', offset.toFixed(2));
  $('#ringLabel').textContent = s.pct + '%';

  renderHeatmap(s.byDate);
  renderTopicMiniGrid();
}

function renderTopicMiniGrid() {
  const stats = computeTopicStats();
  const host = $('#topicMiniGrid');
  host.innerHTML = stats.map(t => topicCardHTML(t)).join('');
}

function topicCardHTML(t) {
  return `
    <div class="topic-card">
      <div class="t-head">
        <span class="t-name">${escapeHtml(t.topic)}</span>
        <span class="t-pct">${t.pct}%</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${t.pct}%"></div></div>
      <div class="t-nums">${t.solved} solved &middot; ${t.remaining} left &middot; ${t.total} total</div>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   7. RENDER — HEATMAP
   -------------------------------------------------------------------------- */
function heatLevel(count) {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 5) return 3;
  return 4;
}

function renderHeatmap(byDate) {
  const year = new Date().getFullYear();
  $('#heatmapYear').textContent = year;
  const grid = $('#heatmapGrid');
  grid.innerHTML = '';

  const start = new Date(year, 0, 1);
  const end = new Date(year, 11, 31);
  // pad start to Sunday
  const startDow = start.getDay();
  const gridStart = new Date(start);
  gridStart.setDate(gridStart.getDate() - startDow);

  let totalSolvedThisYear = 0;
  const cells = [];
  let cursor = new Date(gridStart);
  while (cursor <= end) {
    const dateStr = fmtDate(cursor);
    const inYear = cursor.getFullYear() === year;
    const names = byDate[dateStr] || [];
    if (inYear) totalSolvedThisYear += names.length;
    cells.push({ date: dateStr, count: names.length, names, inYear });
    cursor.setDate(cursor.getDate() + 1);
  }

  cells.forEach(c => {
    const div = document.createElement('div');
    const lvl = heatLevel(c.count);
    div.className = 'heat-cell' + (lvl ? ' l' + lvl : '');
    if (!c.inYear) div.style.opacity = '0.25';
    div.dataset.date = c.date;
    div.dataset.count = c.count;
    div.dataset.names = c.names.join('|');
    grid.appendChild(div);
  });

  $('#heatmapTotal').textContent = totalSolvedThisYear + ' problems solved this year';
}

/* Tooltip for heatmap */
function initHeatmapTooltip() {
  const tooltip = $('#tooltip');
  document.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (!cell || !cell.dataset.date) return;
    const date = cell.dataset.date;
    const count = cell.dataset.count;
    const names = cell.dataset.names ? cell.dataset.names.split('|').filter(Boolean) : [];
    const niceDate = new Date(date + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    tooltip.innerHTML = `<strong>${count}</strong> problem${count == 1 ? '' : 's'} solved<br>${niceDate}` +
      (names.length ? `<div class="tt-list">${names.slice(0, 6).map(escapeHtml).join('<br>')}${names.length > 6 ? '<br>+' + (names.length - 6) + ' more' : ''}</div>` : '');
    tooltip.style.display = 'block';
  });
  document.addEventListener('mousemove', (e) => {
    if (tooltip.style.display === 'block') {
      tooltip.style.left = Math.min(e.clientX + 14, window.innerWidth - 260) + 'px';
      tooltip.style.top = Math.max(e.clientY - 10, 10) + 'px';
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('.heat-cell')) tooltip.style.display = 'none';
  });
}

/* --------------------------------------------------------------------------
   8. RENDER — PROBLEMS TABLE
   -------------------------------------------------------------------------- */
function populateTopicFilter() {
  const sel = $('#filterTopic');
  TOPICS.forEach(t => {
    const opt = document.createElement('option');
    opt.value = t;
    opt.textContent = t;
    sel.appendChild(opt);
  });
}

function getFilteredProblems() {
  const f = state.filters;
  return PROBLEMS.filter(p => {
    const pr = getProgress(p.id);
    if (f.search && !p.name.toLowerCase().includes(f.search.toLowerCase())) return false;
    if (f.topic && p.topic !== f.topic) return false;
    if (f.diff && p.diff !== f.diff) return false;
    if (f.status && pr.status !== f.status) return false;
    if (f.fav === 'fav' && !pr.favorite) return false;
    return true;
  });
}

function diffTagClass(diff) {
  if (diff === 'Easy') return 'tag-easy';
  if (diff === 'Medium') return 'tag-medium';
  return 'tag-hard';
}

function revChipState(pr, key, dateKey) {
  const done = pr[key];
  if (done) return 'done';
  if (pr.status === 'solved' && pr[dateKey]) {
    if (todayStr() > pr[dateKey]) return 'overdue';
  }
  return '';
}

function renderProblemsTable() {
  const list = getFilteredProblems();
  const body = $('#problemsBody');
  if (!list.length) {
    body.innerHTML = `<tr><td colspan="12"><div class="empty-state"><div class="ic">&#9711;</div>No problems match your filters.</div></td></tr>`;
  } else {
    body.innerHTML = list.map(p => {
      const pr = getProgress(p.id);
      const isSolved = pr.status === 'solved';
      const isAttempted = pr.status === 'attempted';
      return `
      <tr class="${isSolved ? 'solved-row' : isAttempted ? 'attempted-row' : ''}" data-id="${p.id}">
        <td class="sn">${p.sn}</td>
        <td><button class="fav-btn ${pr.favorite ? 'active' : ''}" data-action="fav" data-id="${p.id}">${pr.favorite ? '★' : '☆'}</button></td>
        <td>
          <div class="pname">
            <a href="${p.link}" target="_blank" rel="noopener">${escapeHtml(p.name)} <span class="link-ic">↗</span></a>
            <span class="sub">${escapeHtml(p.topic)} / ${escapeHtml(p.sub)}</span>
          </div>
        </td>
        <td><span class="tag ${diffTagClass(p.diff)}">${p.diff}</span></td>
        <td>${escapeHtml(p.plat)}</td>
        <td>
          <select class="status-select st-${pr.status}" data-action="status" data-id="${p.id}">
            <option value="not-started" ${pr.status === 'not-started' ? 'selected' : ''}>Not Started</option>
            <option value="attempted" ${pr.status === 'attempted' ? 'selected' : ''}>Attempted</option>
            <option value="solved" ${pr.status === 'solved' ? 'selected' : ''}>Solved</option>
          </select>
        </td>
        <td><input type="date" class="time-input" style="width:118px;" data-action="dateSolved" data-id="${p.id}" value="${pr.dateSolved || ''}" ${isSolved ? '' : 'disabled'} /></td>
        <td><input type="number" min="0" class="time-input" data-action="timeTaken" data-id="${p.id}" value="${pr.timeTaken || ''}" placeholder="—" /></td>
        <td><button class="rev-chip ${revChipState(pr, 'rev1', 'rev1Due')}" data-action="rev" data-rev="rev1" data-id="${p.id}" ${isSolved ? '' : 'disabled'}>${pr.rev1 ? '✓' : '1'}</button></td>
        <td><button class="rev-chip ${revChipState(pr, 'rev2', 'rev2Due')}" data-action="rev" data-rev="rev2" data-id="${p.id}" ${isSolved ? '' : 'disabled'}>${pr.rev2 ? '✓' : '2'}</button></td>
        <td><button class="rev-chip ${revChipState(pr, 'rev3', 'rev3Due')}" data-action="rev" data-rev="rev3" data-id="${p.id}" ${isSolved ? '' : 'disabled'}>${pr.rev3 ? '✓' : '3'}</button></td>
        <td><input type="text" class="notes-input" data-action="notes" data-id="${p.id}" value="${escapeHtml(pr.notes || '')}" placeholder="add note..." /></td>
      </tr>`;
    }).join('');
  }
  $('#filterCount').textContent = `${list.length} / ${PROBLEMS.length} problems`;
}

/* --------------------------------------------------------------------------
   9. RENDER — TOPICS VIEW
   -------------------------------------------------------------------------- */
function renderTopicsFull() {
  const stats = computeTopicStats();
  $('#topicsFullGrid').innerHTML = stats.map(t => topicCardHTML(t)).join('');
}

/* --------------------------------------------------------------------------
   10. RENDER — REVISIONS VIEW
   -------------------------------------------------------------------------- */
function renderRevisions() {
  const rows = [];
  PROBLEMS.forEach(p => {
    const pr = state.progress[p.id];
    if (!pr || pr.status !== 'solved' || !pr.dateSolved) return;
    if (pr.rev1 && pr.rev2 && pr.rev3) return; // fully revised, skip
    rows.push({ p, pr });
  });

  const body = $('#revisionsBody');
  const empty = $('#revisionsEmpty');
  if (!rows.length) {
    body.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  body.innerHTML = rows.map(({ p, pr }) => {
    const due1 = pr.rev1Due || addDays(pr.dateSolved, 1);
    const due2 = pr.rev2Due || addDays(pr.dateSolved, 7);
    const due3 = pr.rev3Due || addDays(pr.dateSolved, 21);
    const overallOverdue = (!pr.rev1 && todayStr() > due1) || (!pr.rev2 && todayStr() > due2) || (!pr.rev3 && todayStr() > due3);
    return `
    <tr data-id="${p.id}">
      <td><a href="${p.link}" target="_blank" rel="noopener">${escapeHtml(p.name)}</a></td>
      <td>${escapeHtml(p.topic)}</td>
      <td class="num">${pr.dateSolved}</td>
      <td><button class="rev-chip ${revChipState(pr, 'rev1', 'rev1Due')}" data-action="rev" data-rev="rev1" data-id="${p.id}" title="Due ${due1}">${pr.rev1 ? '✓' : '1'}</button></td>
      <td><button class="rev-chip ${revChipState(pr, 'rev2', 'rev2Due')}" data-action="rev" data-rev="rev2" data-id="${p.id}" title="Due ${due2}">${pr.rev2 ? '✓' : '2'}</button></td>
      <td><button class="rev-chip ${revChipState(pr, 'rev3', 'rev3Due')}" data-action="rev" data-rev="rev3" data-id="${p.id}" title="Due ${due3}">${pr.rev3 ? '✓' : '3'}</button></td>
      <td>${overallOverdue ? '<span class="badge-overdue">Overdue</span>' : '<span class="badge-upcoming">On track</span>'}</td>
    </tr>`;
  }).join('');
}

/* --------------------------------------------------------------------------
   11. RENDER — STATS VIEW
   -------------------------------------------------------------------------- */
function renderStatsView() {
  const s = computeStats();
  $('#statAvgDay').textContent = s.avgPerDay.toFixed(2);
  $('#statStudyDays').textContent = s.studyDays;
  $('#statStudyHours').textContent = s.totalHours + 'h';
  $('#statBestDay').textContent = s.bestDay ? `${s.bestDay} (${s.bestCount})` : '—';
  $('#statCurrStreak2').textContent = s.currentStreak;
  $('#statLongStreak2').textContent = s.longestStreak;

  const diffCounts = { Easy: [0, 0], Medium: [0, 0], Hard: [0, 0] }; // [solved,total]
  PROBLEMS.forEach(p => {
    diffCounts[p.diff][1]++;
    const pr = state.progress[p.id];
    if (pr && pr.status === 'solved') diffCounts[p.diff][0]++;
  });
  $('#difficultyBreakdown').innerHTML = Object.entries(diffCounts).map(([diff, [solved, total]]) => `
    <div class="row"><span>${diff}</span><span class="v">${solved} / ${total}</span></div>
  `).join('');

  const stats = computeTopicStats();
  $('#topicStatsGrid').innerHTML = stats.map(t => topicCardHTML(t)).join('');
}

/* --------------------------------------------------------------------------
   12. EVENT HANDLING — table interactions (event delegation)

   IMPORTANT: these are split by event TYPE, not just by data-action.
   A single generic handler wired to both 'click' and 'change' on the same
   container caused a real bug: clicking a <select> to open its dropdown
   fires a 'click' event that bubbles up before the user picks a new
   option. If that click handler treated the select's current (unchanged)
   value as a status update and re-rendered the table, it destroyed the
   just-opened dropdown out from under the user — so choosing "Attempted"
   or "Solved" appeared to do nothing. Buttons (favorite, revision chips)
   are legitimately click-driven; selects and text/number inputs are not.
   -------------------------------------------------------------------------- */

function handleRowClick(e) {
  // Only buttons should react to click: favorite star + revision chips.
  const el = e.target.closest('button[data-action]');
  if (!el) return;
  const id = el.dataset.id;
  if (!id) return;
  const pr = getProgress(id);
  const action = el.dataset.action;

  if (action === 'fav') {
    pr.favorite = !pr.favorite;
    persistAndRerender();
  } else if (action === 'rev') {
    const revKey = el.dataset.rev;
    pr[revKey] = !pr[revKey];
    if (pr[revKey]) pr[revKey + 'Completed'] = todayStr();
    persistAndRerender();
  }
}

function handleRowChange(e) {
  // <select> and <input type="date"> fire 'change' when a value is committed.
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const tag = el.tagName;
  if (tag !== 'SELECT' && el.type !== 'date') return;
  const id = el.dataset.id;
  if (!id) return;
  const pr = getProgress(id);
  const action = el.dataset.action;

  if (action === 'status') {
    pr.status = el.value;
    if (pr.status === 'solved' && !pr.dateSolved) {
      pr.dateSolved = todayStr();
      setRevDueDates(pr);
    }
    persistAndRerender();
    showToast(
      pr.status === 'solved' ? `Marked "${PROBLEMS.find(p => p.id === id).name}" as solved 🎉` :
      pr.status === 'attempted' ? 'Marked as attempted.' : 'Marked as not started.',
      pr.status === 'solved' ? 'success' : ''
    );
  } else if (action === 'dateSolved') {
    pr.dateSolved = el.value;
    setRevDueDates(pr);
    persistAndRerender();
  }
}

function handleRowInput(e) {
  // Free-typing fields: number (time taken) and text (notes). Debounced by caller.
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action !== 'timeTaken' && action !== 'notes') return;
  const id = el.dataset.id;
  if (!id) return;
  const pr = getProgress(id);

  if (action === 'timeTaken') {
    pr.timeTaken = el.value;
  } else if (action === 'notes') {
    pr.notes = el.value;
  }
  saveProgress();
}

function setRevDueDates(pr) {
  if (!pr.dateSolved) return;
  pr.rev1Due = addDays(pr.dateSolved, 1);
  pr.rev2Due = addDays(pr.dateSolved, 7);
  pr.rev3Due = addDays(pr.dateSolved, 21);
}

function persistAndRerender() {
  saveProgress();
  renderCurrentView();
  renderDashboard(); // keep sidebar streak + numbers fresh everywhere
}

/* debounce for text inputs so we don't re-render on every keystroke */
function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

/* --------------------------------------------------------------------------
   13. VIEW SWITCHING
   -------------------------------------------------------------------------- */
const VIEW_META = {
  dashboard: { title: 'Dashboard', sub: "Your progress through Striver's A2Z DSA Sheet" },
  problems: { title: 'Problems', sub: 'Every problem in the sheet — search, filter, and track' },
  topics: { title: 'Topics', sub: 'Progress broken down by topic' },
  revisions: { title: 'Revisions', sub: 'Spaced revision schedule for solved problems' },
  stats: { title: 'Statistics', sub: 'Deeper numbers on how you solve' }
};

function switchView(view) {
  state.currentView = view;
  $$('.view').forEach(v => v.classList.remove('active'));
  $('#view-' + view).classList.add('active');
  $$('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.view === view));
  $('#viewTitle').textContent = VIEW_META[view].title;
  $('#viewSub').textContent = VIEW_META[view].sub;
  renderCurrentView();
  // close mobile sidebar after nav
  $('#sidebar').classList.remove('open');
}

function renderCurrentView() {
  switch (state.currentView) {
    case 'dashboard': renderDashboard(); break;
    case 'problems': renderProblemsTable(); break;
    case 'topics': renderTopicsFull(); break;
    case 'revisions': renderRevisions(); break;
    case 'stats': renderStatsView(); break;
  }
}

/* --------------------------------------------------------------------------
   14. EXPORT / IMPORT / RESET
   -------------------------------------------------------------------------- */
function exportProgress() {
  const payload = {
    app: 'a2z-dsa-tracker',
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: state.progress
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `a2z-dsa-progress-${todayStr()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('Progress exported successfully.', 'success');
}

function importProgress(file) {
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      const incoming = data.progress || data; // allow raw progress object too
      if (typeof incoming !== 'object') throw new Error('Invalid file');
      state.progress = incoming;
      saveProgress();
      renderCurrentView();
      renderDashboard();
      showToast('Progress imported successfully.', 'success');
    } catch (err) {
      console.error(err);
      showToast('Import failed — invalid file format.', 'danger');
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  showConfirmModal(
    'Reset all progress?',
    'This will permanently delete every status, note, and revision you have logged. This cannot be undone.',
    () => {
      state.progress = {};
      localStorage.removeItem(STORAGE_KEY);
      renderCurrentView();
      renderDashboard();
      showToast('All progress has been reset.', 'success');
    }
  );
}

/* --------------------------------------------------------------------------
   15. UI UTILITIES — toast, modal, escape, query shorthands
   -------------------------------------------------------------------------- */
function $(sel) { return document.querySelector(sel); }
function $$(sel) { return Array.from(document.querySelectorAll(sel)); }

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function showToast(message, type = '') {
  const host = $('#toastHost');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  host.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}

function showConfirmModal(title, body, onConfirm) {
  const host = $('#modalHost');
  host.innerHTML = `
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal">
        <h3>${escapeHtml(title)}</h3>
        <p>${escapeHtml(body)}</p>
        <div class="modal-actions">
          <button class="btn" id="modalCancel">Cancel</button>
          <button class="btn btn-danger" id="modalConfirm">Yes, reset</button>
        </div>
      </div>
    </div>`;
  $('#modalCancel').addEventListener('click', () => host.innerHTML = '');
  $('#modalOverlay').addEventListener('click', (e) => { if (e.target.id === 'modalOverlay') host.innerHTML = ''; });
  $('#modalConfirm').addEventListener('click', () => { onConfirm(); host.innerHTML = ''; });
}

/* --------------------------------------------------------------------------
   16. INIT
   -------------------------------------------------------------------------- */
function init() {
  populateTopicFilter();
  initHeatmapTooltip();

  // nav
  $$('.nav-item').forEach(item => {
    item.addEventListener('click', () => switchView(item.dataset.view));
  });

  // mobile sidebar toggle
  $('#mobileToggle').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

  // top bar actions
  $('#btnExport').addEventListener('click', exportProgress);
  $('#btnExportSide').addEventListener('click', exportProgress);
  $('#btnImport').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', (e) => {
    if (e.target.files[0]) importProgress(e.target.files[0]);
    e.target.value = '';
  });
  $('#btnReset').addEventListener('click', resetProgress);

  // filters
  const debouncedSearch = debounce((val) => {
    state.filters.search = val;
    renderProblemsTable();
  }, 150);
  $('#searchInput').addEventListener('input', (e) => debouncedSearch(e.target.value));
  $('#filterTopic').addEventListener('change', (e) => { state.filters.topic = e.target.value; renderProblemsTable(); });
  $('#filterDifficulty').addEventListener('change', (e) => { state.filters.diff = e.target.value; renderProblemsTable(); });
  $('#filterStatus').addEventListener('change', (e) => { state.filters.status = e.target.value; renderProblemsTable(); });
  $('#filterFav').addEventListener('change', (e) => { state.filters.fav = e.target.value; renderProblemsTable(); });

  // table delegation — each event type maps to its own handler so a click
  // used to open a <select> can never be mistaken for a value change.
  $('#problemsBody').addEventListener('click', handleRowClick);
  $('#problemsBody').addEventListener('change', handleRowChange);
  $('#problemsBody').addEventListener('input', debounce(handleRowInput, 300));
  $('#revisionsBody').addEventListener('click', handleRowClick);

  renderDashboard();
  renderCurrentView();
}

document.addEventListener('DOMContentLoaded', init);
