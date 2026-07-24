import { LinkedList } from "./LinkedList";

export class HashMap {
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

	set(key, value) {
		const hashCode = this.hash(key);

		if (this.buckets[hashCode] === undefined) {
			this.buckets[hashCode] = new LinkedList();
		}

		const bucket = this.buckets[hashCode];
		let current = bucket.headNode;

		while (current != null) {
			if (current.value.key === key) {
				current.value.value = value;
				return;
			}

			current = current.nextNode;
		}

		bucket.append({ key, value });
		this.size++;

		if (this.size > this.capacity * this.loadFactor) {
			const entries = this.entries();
			
			this.capacity *= 2;
			this.size = 0;
			this.buckets = new Array(this.capacity);

			for (let entry of entries) {
				this.set(entry[0], entry[1]);
			}
		}
	}

	get(key) {
		const hashCode = this.hash(key);

		if (this.buckets[hashCode] === undefined) {
			return null;
		}

		const bucket = this.buckets[hashCode];
		let current = bucket.headNode;

		while (current != null) {
			if (current.value.key === key) {
				return current.value.value;
			}

			current = current.nextNode;
		}

		return null;
	}

	has(key) {
		const hashCode = this.hash(key);

		if (this.buckets[hashCode] === undefined) {
			return false;
		}

		const bucket = this.buckets[hashCode];
		let current = bucket.headNode;

		while (current != null) {
			if (current.value.key === key) {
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
			if (current.value.key === key) {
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
		for (let i = 0; i < this.capacity; i++) {
			this.buckets[i] = undefined;
		}

		this.size = 0;
	}

	keys() {
		let keys = [];
		for (let i = 0; i < this.capacity; i++) {
			if (this.buckets[i] === undefined) {
				continue;
			}

			let current = this.buckets[i].headNode;

			while (current != null) {
				keys.push(current.value.key);
				current = current.nextNode;
			}
		}

		return keys;
	}

	values() {
		let values = [];
		for (let i = 0; i < this.capacity; i++) {
			if (this.buckets[i] === undefined) {
				continue;
			}

			let current = this.buckets[i].headNode;

			while (current != null) {
				values.push(current.value.value);
				current = current.nextNode;
			}
		}

		return values;
	}

	entries() {
		let entries = [];
		for (let i = 0; i < this.capacity; i++) {
			if (this.buckets[i] === undefined) {
				continue;
			}

			let current = this.buckets[i].headNode;

			while (current != null) {
				entries.push([current.value.key, current.value.value]);
				current = current.nextNode;
			}
		}

		return entries;
	}
}
