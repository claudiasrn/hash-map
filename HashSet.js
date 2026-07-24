import { LinkedList } from "./LinkedList.js";

export class HashSet {
    constructor() {
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = new Array(16);
        this.size = 0;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        return hashCode;
    }

    set(key) {
        const hashCode = this.hash(key);

        if (this.buckets[hashCode] === undefined) {
            this.buckets[hashCode] = new LinkedList();
        }

        const bucket = this.buckets[hashCode];
        let current = bucket.headNode;

        while (current != null) {
            if (current.value === key) {
                return;
            }

            current = current.nextNode;
        }

        bucket.append(key);
        this.size++;

        if (this.size > this.capacity * this.loadFactor) {
            const keys = this.keys();
            
            this.capacity *= 2;
            this.size = 0;
            this.buckets = new Array(this.capacity);

            for (let key of keys) {
                this.set(key);
            }
        }
    }

    has(key) {
        const hashCode = this.hash(key);

        if (this.buckets[hashCode] === undefined) {
            return false;
        }

        const bucket = this.buckets[hashCode];
        let current = bucket.headNode;

        while (current != null) {
            if (current.value === key) {
                return true;
            }

            current = current.nextNode;
        }

        return false;
    }

    remove(key) {
        const hashCode = this.hash(key);

        if (this.buckets[hashCode] === undefined) {
            return false;
        }

        const bucket = this.buckets[hashCode];
        let current = bucket.headNode;
        let index = 0;

        while (current != null) {
            if (current.value === key) {
                bucket.removeAt(index);
                this.size--;
                return true;
            }
            index++;
            current = current.nextNode;
        }

        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.buckets = new Array(16);
        this.size = 0;
        this.capacity = 16;
    }

    keys() {
        let keys = [];
        for (let i = 0; i < this.capacity; i++) {
            if (this.buckets[i] === undefined) {
                continue;
            }

            let current = this.buckets[i].headNode;

            while (current != null) {
                keys.push(current.value);
                current = current.nextNode;
            }
        }

        return keys;
    }
}