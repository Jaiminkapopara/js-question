// const documents = [
//     { id: 1, tags: ['js', 'react', 'node'] },
//     { id: 2, tags: ['js', 'vue'] },
//     { id: 3, tags: ['react', 'angular'] },
//     { id: 4, tags: [] }
// ];
// const documents = [{ id: 1, tags: ['js', 'react', 'node'] }, { id: 2, tags: ['js', 'vue'] }, { id: 3, tags: ['react', 'angular'] }];
// const documents = [];
// const documents = [{ id: 101, tags: ['general'] }, { id: 102, tags: ['general'] }, { id: 103, tags: ['unique'] }];
// const documents = [{ id: 50, tags: [] }, { id: 51, tags: ['test_only'] }];
const documents = [{ id: 5, tags: ['a', 'b'] }, { id: 6, tags: ['c', 'a'] }, { id: 7, tags: ['b', 'c'] }];

// Expected Output: 
// {
//     "js": [1, 2],
//     "react": [1, 3],
//     "node": [1],
//     "vue": [2],
//     "angular": [3]
// }

const group = (arr) => {
    const result = {}

    arr.map((item) => {
        if (item.tags) {
            item.tags.map(tag => {
                if (!result[tag]) {
                    result[tag] = [item.id]
                } else {
                    result[tag].push(item.id)
                }
            })
        }
    })

    return result
}

// console.log(group(documents))

// 2. Group Users by Role
const users = [
    { id: 1, name: "John", role: "admin" },
    { id: 2, name: "Jane", role: "user" },
    { id: 3, name: "Mike", role: "admin" }
];

// {
//   admin: [
//     { id: 1, name: "John", role: "admin" },
//     { id: 3, name: "Mike", role: "admin" }
//   ],
//   user: [
//     { id: 2, name: "Jane", role: "user" }
//   ]
// }

const roleGroup = (arr) => {
    const result = {}

    arr.map(item => {
        if (!result[item.role]) {
            result[item.role] = [item]
        } else {
            result[item.role].push(item)
        }
    })

    return result
}

// console.log(roleGroup(users))

// 2. Count Frequency of Words
const words = ["apple", "banana", "apple", "orange", "banana", "apple"];

// {
//   apple: 3,
//   banana: 2,
//   orange: 1
// }

const Frequency = (arr) => {
    const result = {}

    arr.map(item => {
        if (!result[item]) {
            result[item] = 1
        } else {
            result[item] += 1
        }
    })

    return result
}

// console.log(Frequency(words))

// 3. Find Duplicate Elements
const arr = [1, 2, 3, 2, 4, 5, 1]

// [1, 2]

const findDuplicates = (arr) => {
    const duplicates = []
    const seen = new Set()

    arr.map(item => {

        if (seen.has(item)) {
            duplicates.push(item)
        }
        seen.add(item)

    })
    return duplicates
}

// console.log(findDuplicates(arr))

// 4. Flatten Nested Array
const nestedArray = [1, [2, [3, 4]], 5]

// [1, 2, 3, 4, 5]

const flattenArray = (arr, result = []) => {

    arr.map(item => {
        if (Array.isArray(item)) {
            flattenArray(item, result)
        } else {
            result.push(item)
        }
    })

    return result
}

// console.log(flattenArray(nestedArray))

// 5. Most Frequent Element
const numbersArray = [1, 2, 2, 3, 1, 2, 4]

// 2

const mostFrequent = (arr) => {
    const freq = {}
    let maxnumber = arr[0] || -Infinity
    let result

    arr.map(item => {
        freq[item] = (freq[item] || 0) + 1
        if (maxnumber < freq[item]) {
            result = item
        }
    })

    return result
}

// console.log(mostFrequent(numbersArray))

// 6. Create ID-Based Lookup Object

const usersArray = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
];

// {
//   1: { id: 1, name: "John" },
//   2: { id: 2, name: "Jane" }
// }

const idBaseGroup = (arr) => {
    const result = {}

    arr.map(item => {
        if (!result[item.id]) {
            result[item.id] = [item]
        } else {
            result[item.id].push(item)
        }
    })

    return result
}

// console.log(idBaseGroup(usersArray))

// 7. Debounce Function

const debounce = (func, delay) => {
    let timer

    return function (...args) {
        clearInterval(timer)

        timer = setTimeout(() => {
            func.apply(this, args)
        }, delay);
    }
}

// 8. Deep Clone Object

function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    const cloned = {};

    for (const key in obj) {
        cloned[key] = deepClone(obj[key]);
    }

    return cloned;
}

// 10. Group Orders by User ID
const orders = [
    { userId: 1, order: "Laptop" },
    { userId: 2, order: "Phone" },
    { userId: 1, order: "Keyboard" }
];

// {
//   1: ["Laptop", "Keyboard"],
//   2: ["Phone"]
// }

const groupById = (arr) => {
    const result = {}

    arr.map(item => {
        if (!result[item.userId]) {
            result[item.userId] = [item.order]
        } else {
            result[item.userId].push(item.order)
        }
    })

    return result
}

// console.log(groupById(orders))