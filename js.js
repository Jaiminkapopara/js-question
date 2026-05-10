//1. second largest number in an array

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10];

const findeSecondLargestNumber = (arr) => {
    const uniqueNumbers = new Set(arr);

    const uniqueNumberArray = [...uniqueNumbers]
    return uniqueNumberArray.sort()[uniqueNumberArray.length - 1]
}

// console.log(findeSecondLargestNumber(arr))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//2. Rotate Array by K
// Input: [1,2,3,4,5], k=2
// Output: [4,5,1,2,3]

function rotateArray(arr, k) {
    k = k % arr.length;

    return arr.slice(-k).concat(arr.slice(0, -k));
}

// console.log(rotateArray([1, 2, 3, 4, 5], -2))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//3. Find Missing Number
// Input: [1,2,4,5]
// Output: 3

const findMissing = (arr) => {
    const n = arr.length + 1
    const totalsum = n * (n + 1) / 2
    const sum = arr.reduce((item, acc) => {
        acc = acc + item
        return acc
    }, 0)
    const missing = totalsum - sum

    return missing
}

// console.log(findMissing([1, 2, 3, 4, 5, 7]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

// 4. Check Palindrome
// Input: "madam"
// Output: true

const isPalindrome = (str) => {
    const reversed = str.split('').reverse().join('')

    return str === reversed
}

// console.log(isPalindrome("madam"))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//5. Count Character Frequency
// Input: "aabbbc"
// Output:
// {
//   a:2,
//   b:3,
//   c:1
// }

const countFrequency = (string) => {
    const result = {}

    string.split('').map((char) => {
        if(result.hasOwnProperty(char)){
            result[char] += 1
        }else{
            result[char] = 1
        }
    })

    return result;
}
// console.log(countFrequency("aabbbc"))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//6. Reverse Words in String
// Input: "I love JS"
// Output: "JS love I"

const reverseWords = (string) => {
    const reversed = string.split(' ').reverse().join(' ')
    return reversed
}
// console.log(reverseWords("I love JS"))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//7. First Non-Repeating Character
// Input: "aabbcddee"
// Output: "c"

const nonRepeating = (string) => {
    const map = new Map()
    let result;

    string.split('').map((char) => {
        if(map.has(char)){
            map.set(char, map.get(char) + 1)
        }else {
            map.set(char, 1)
        }
    })

    for (const [key, value] of map) {
        if(!result && value === 1){
            result = key
            break;
        }
    }

    return result
}
// console.log(nonRepeating("acabbcddxee"))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//8. Two Sum
// Input: [2,7,11,15], target=9
// Output: [0,1]

const twoSum = (arr, target) =>{
    const result = [] 

    arr.map((item, index) => {
        const remaining = target - item

        if(arr.includes(remaining) && !result.flat(1).includes(arr.indexOf(remaining))){
            result.push([index, arr.indexOf(remaining)])
        }
    })

    return result
}

// console.log(twoSum([2,7,11, 5, 4,15], 9))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//9. Find Duplicates
// Input: [1,2,3,2,4,1]
// Output: [1,2]

const findDuplicates = (arr) => {
    const freq = {}
    const result = []

    arr.map((item) => {
        freq[item] = (freq[item] || 0) + 1
    })

    for (const key in freq) {
       if(freq[key] > 1){
        result.push(Number(key) || key)
       }
    }

    return result
}

// console.log(findDuplicates([1,2,3,'s',2, 's',4,1]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//10. Group Anagrams
// Input: ["eat","tea","tan","ate","nat","bat"]

// Output:
// [
//  ["eat","tea","ate"],
//  ["tan","nat"],
//  ["bat"]
// ]

const groupAnagram = (arr) => {
    const map = {}

    arr.map(item => {
        const sorted = item.split('').sort()

        if(!map[sorted]){
            map[sorted] = [item] 
        } else {
            map[sorted].push(item)
        }
    })

    return Object.values(map)
}

// console.log(groupAnagram(["eat","tea","tan","ate","nat","bat"]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//11. Fibonacci Using Recursion
// fib(6) => 8
// 1,1,2,3,5,8

const fibonacci = (num) => {
    if(num === 0) return 0
    if(num === 1) return 1

    return fibonacci(num-1) + fibonacci(num-2)
}
// console.log(fibonacci(6))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//12. Flatten Nested Array
// [1,[2,[3,4]],5]

const flattenArray = (arr) => {
    // return arr.flat(Infinity)

    const result = []

    arr.map(item => {
        if(Array.isArray(item)) {
            result.push(...flattenArray(item))
        }else {
            result.push(item)
        }
    })

    return result
}

// console.log(flattenArray([1,[2,[3,4]],5]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//13. Valid Parentheses
// Input: "()[]{}"
// Output: true
function isValid(str) {
    let stack = [];
  
    let map = {
      ')': '(',
      ']': '[',
      '}': '{'
    };
  
    for (let char of str) {
      if (char === '(' || char === '[' || char === '{') {
        stack.push(char);
      } else {
        if (stack.pop() !== map[char]) {
          return false;
        }
      }
    }
  
    return stack.length === 0;
  }
  
//   console.log(isValid("()[]{}"));

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//14. Longest Substring Without Repeating Characters
// Input: "abcabcbb"
// Output: 3

const subString = (str) => {
    const seen = new Set()
    let max = 0
    let current = 0

    str.split('').map(char => {
        if(seen.has(char)){
            current = 0
        }else{
            current += 1
        }
        seen.add(char)
        max = Math.max(max, current)
    })

    return max
}
// console.log(subString('abcabcbb'))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//15. Maximum Sum of K Consecutive Elements
// Input: [2,1,5,1,3,2], k=3
// Output: 9

const sumOfK = (arr, window) => {
    let windowSum = 0;

    // first window sum 
    for(i=0; i<window; i++ ){
        windowSum += arr[i]
    }

    let maxSum = windowSum

    for(i = window; i < arr.length; i++){
        windowSum = windowSum - arr[i-window] + arr[i]
        maxSum = Math.max(windowSum, maxSum)
    }

    return maxSum
}

// console.log(sumOfK([2,1,5,1,3,2],3))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//16. Binary Search
// Input: [1,2,3,4,5], target=4
// Output: 3

const binarySearch = (arr, target) => {
    let left = 0
    let right = arr.length-1

    while(left < right){
        let mid = Math.floor((left+right)/2)
        let midValue = arr[mid]

        if(midValue === target){
            return mid
        }

        if(midValue > target){
            right = mid-1
        }

        if(midValue < target){
            left = mid+1
        }
    }

    return -1
}
// console.log(binarySearch([1,2,3,4,5], 4))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//17. Merge Two Sorted Arrays
// Input:
// [1,3,5]
// [2,4,6]

// Output:
// [1,2,3,4,5,6]

const mergeSorted = (array1, array2) => {
    let i =0;
    let j = 0;
    const result = []

    while(array1.length > i && array2.length > j){
        if(array1[i] > array2[j]){
            result.push(array2[j])
            j++
        }else {
            result.push(array1[i])
            i++
        }
    }

    while(i < array1.length){
        result.push(array1[i])
        i++
    }

    while(j < array2.length){
        result.push(array2[j])
        j++
    }

    return result 
}

// console.log(mergeSorted([1,3,5], [2,4,6]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//18. Best Time to Buy and Sell Stock
const sellStock = (arr) => {
    let minPrice = arr[0]
    let profit = 0

    arr.map(item => {
        minPrice = Math.min(item, minPrice)
        
        profit = Math.max(profit, item - minPrice)
    })

    return profit
}

// console.log(sellStock([7,1,5,3,6,4]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//19. product of array 
function productExceptSelf(nums) {
    const result = []
    // LEFT PRODUCTS
    let prefix = 1;

    for (let i = 0; i < nums.length; i++) {

        // Store left product
        result[i] = prefix;

        // Update prefix
        prefix *= nums[i];
    }



    // RIGHT PRODUCTS
    let suffix = 1;

    for (let i = nums.length - 1; i >= 0; i--) {

        // Multiply right product
        result[i] *= suffix;

        // Update suffix
        suffix *= nums[i];
    }

    return result
  }
  
//   console.log(productExceptSelf([1,2,3,4]));

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//20. Longest Consecutive Sequence
function longestConsecutive(nums) {
  const sorted = nums.sort((a, b) => a - b);
  let longest = 0
  let current = 0

  const diff = sorted.map((item, index) => {
    return Math.abs(item - sorted[index+1])
  })

  diff.map(item => {
    if(item === 1){
        current += 1
        longest = Math.max(longest, current)
    }else {
        current = 0
    }
  })

  return longest
}

// console.log(longestConsecutive([100, 101,4,200,1,3,2]));

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//21. Container With Most Water
const mostArea = (arr) => {
    let maxArea = 0;
    let left = 0
    let right = arr.length - 1

    while(left < right){
        const width = right - left 
        const height = Math.min(arr[left], arr[right])

        const area = width * height
        maxArea = Math.max(area, maxArea)

        if(arr[left] > arr[right]){
            right--
        }else{
            left++
        }
    }

    return maxArea
}

// console.log(mostArea([1,100,100,100,100]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//22. Valid Anagram
const isAnagram = (string1, string2) => {
    if(string1.length !== string2.length) return false

    const freq = {}

    string1.split('').map((item) => {
        freq[item] = (freq[item] || 0) + 1
    })

    string2.split('').map(item => {
        if(!freq[item]){
            return false
        }
        freq[item] = freq[item] - 1
    })

    return true
}

// console.log(isAnagram("listen", "silent"));

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//23. Remove Duplicates from Sorted Array
const removeDuplicates = (arr) => {
    const result = [arr[0]]

    for(i=1; i < arr.length; i++){
        if(arr[i] !== arr[i-1]){
            result.push(arr[i])
        }
    }

    return result
}

// console.log(removeDuplicates([1,2,2,3,4]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//24. Chunk Array
const chunkArray = (arr, size) => {
    if(size > arr.length) throw new Error('lengh is bigger than actual arr')

    const result = []

    for(let i = 0; i < arr.length; i = i+size){
        result.push(arr.slice(i, i+size))
    }

    return result
}

// console.log(chunkArray([1,2,3,4,5], 2));

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//25. Check if Two Objects are Equal
function isEqual(obj1, obj2) {
    if (obj1 === obj2) return true;
  
    if (
      typeof obj1 !== 'object' ||
      typeof obj2 !== 'object' ||
      obj1 === null ||
      obj2 === null
    ) {
      return false;
    }
  
    let keys1 = Object.keys(obj1);
    let keys2 = Object.keys(obj2);
  
    if (keys1.length !== keys2.length) {
      return false;
    }
  
    for (let key of keys1) {
      if (!isEqual(obj1[key], obj2[key])) {
        return false;
      }
    }
  
    return true;
  }

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//26. Find Most Frequent Element
// Input:
// [1,2,2,3,3,3,4]

// Output:
// 3
const mostFrequent = (arr) => {
    let maxCount = 0;
    let result
    const freq = {}

    arr.map((item) => {
        freq[item] = (freq[item] || 0) + 1

        if(freq[item] > maxCount){
            maxCount = freq[item]
            result = item
        }
    })

    return result 
}

// console.log(mostFrequent([1,2,2,3,3,3,4]))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//27. Sort Users by Multiple Fields
// Sort users:

// by age ascending
// if same age → name ascending

const users = [
    { name: "John", age: 25 },
    { name: "Bob", age: 20 },
    { name: "Alice", age: 25 },
];

const sortUsers = (arr) => {
    const baseArray = arr
    baseArray.sort((a,b) => {
        if (a.age !== b.age) {
            return a.age - b.age;
        }
        
        return a.name.localeCompare(b.name);
    })

    return baseArray
}

// console.log(sortUsers(users))

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//28. Memoization Function
function memoize(fn) {
    let cache = {};
  
    return function(...args) {
      let key = JSON.stringify(args);
  
      if (cache[key]) {
        return cache[key];
      }
  
      let result = fn(...args);
  
      cache[key] = result;
  
      return result;
    };
  }

// --------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------

//28. Flatten Object
const obj = {
    a: 1,
    b: {
      c: 2,
      d: 3, 
      e: {
        f: 3
      }
    }
  }

const flattenObject = (obj, parent = '', result = {}) => {
    
    for(key in obj){
        let newKey = parent ? `${parent}.${key}` : key

        if(typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])){
            flattenObject(obj[key], newKey, result)
        }else{
            result[newKey] = obj[key]
        }

    }
    return result
}

// console.log(flattenObject(obj))