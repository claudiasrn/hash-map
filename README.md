# Hash Map

A hash map (and hash set) implementation in JavaScript, built for [The Odin Project's HashMap project](https://www.theodinproject.com/lessons/javascript-hashmap). Collisions are handled by chaining entries in a linked list per bucket, and the map grows (doubling capacity) once it crosses its load factor.

## HashMap

- **`hash(key)`** — produces a hash code for a given string key.
- **`set(key, value)`** — adds a key-value pair, or overwrites the value if the key already exists. Triggers a resize (doubling capacity) once the load factor is exceeded.
- **`get(key)`** — returns the value assigned to a key, or `null` if not found.
- **`has(key)`** — returns `true`/`false` depending on whether the key exists.
- **`remove(key)`** — removes the entry for a key and returns `true`, or `false` if the key wasn't found.
- **`length()`** — returns the number of stored keys.
- **`clear()`** — removes all entries.
- **`keys()`** — returns an array of all keys.
- **`values()`** — returns an array of all values.
- **`entries()`** — returns an array of `[key, value]` pairs.

## HashSet (extra credit)

Same underlying structure as `HashMap`, but stores only keys, no values — `set(key)`, `has(key)`, `remove(key)`, `length()`, `clear()`, `keys()`.

`main.js` populates a hash map, tests overwriting existing keys, triggers a resize, and exercises the remaining methods with `console.log`.

## Stack

- Plain JavaScript (ES6 modules)
- Node.js
- Reuses the `LinkedList`/`Node` classes from [linked-lists](https://github.com/claudiasrn/linked-lists) to handle collisions per bucket