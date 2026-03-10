/* =========================================================================
   DSA COs Implementation (CO1 - CO6)
   Drop this at the end of your existing script.js (or replace it).
   It expects your existing 'recipes' array and 'appState' + display functions
   (displayRecipes, displaySearchResults, openRecipeModal, etc.) to exist
   as in your uploaded script.js. See file references in the chat.
   ========================================================================= */

/* eslint-disable no-unused-vars */
(function windowDSA_CO() {
  // Use the existing app data if present (from your original script.js)
  const DATA = (typeof recipes !== 'undefined' && Array.isArray(recipes)) ? recipes : [];
  const STATE = (typeof appState !== 'undefined') ? appState : {
    favorites: [],
    recentRecipes: [],
    filteredRecipes: DATA.slice(),
    displayedRecipes: 12,
    searchQuery: '',
    theme: 'light'
  };

  // Helper to measure runtime and count comparisons/swaps
  function makeMetrics() {
    return { comparisons: 0, swaps: 0, start: 0, end: 0, timeMs: 0 };
  }
  function startMetrics(m) { m.start = performance.now(); }
  function endMetrics(m) { m.end = performance.now(); m.timeMs = m.end - m.start; }

  // ------------------------
  // CO1: Searching & Sorting
  // ------------------------

  // Linear search across recipe name + ingredients (case-insensitive)
  function linearSearch(query) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    const q = String(query).toLowerCase().trim();
    const results = [];
    for (let i = 0; i < DATA.length; i++) {
      metrics.comparisons++;
      const r = DATA[i];
      if (r.name.toLowerCase().includes(q) ||
          (r.description && r.description.toLowerCase().includes(q)) ||
          (r.ingredients && r.ingredients.join(' ').toLowerCase().includes(q))) {
        results.push(r);
      }
    }
    endMetrics(metrics);
    return { results, metrics };
  }

  // Binary search helper (requires sorted array by name)
  function binarySearchByName(sortedArr, targetName) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    let lo = 0, hi = sortedArr.length - 1;
    const target = String(targetName).toLowerCase();
    const results = [];
    while (lo <= hi) {
      metrics.comparisons++;
      const mid = Math.floor((lo + hi) / 2);
      const midName = sortedArr[mid].name.toLowerCase();
      if (midName === target) {
        // expand around mid for possible multiple matches
        let l = mid;
        while (l >= 0 && sortedArr[l].name.toLowerCase() === target) { results.push(sortedArr[l]); l--; }
        let r = mid + 1;
        while (r < sortedArr.length && sortedArr[r].name.toLowerCase() === target) { results.push(sortedArr[r]); r++; }
        break;
      } else if (midName < target) {
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    endMetrics(metrics);
    return { results, metrics };
  }

  // Sorting algorithms return { array, metrics }
  // They operate on shallow copies to avoid mutating original DATA.

  function bubbleSort(arr, compareFn) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    const a = arr.slice();
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - 1 - i; j++) {
        metrics.comparisons++;
        if (compareFn(a[j], a[j + 1]) > 0) {
          const tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;
          metrics.swaps++;
          swapped = true;
        }
      }
      if (!swapped) break;
    }
    endMetrics(metrics);
    return { array: a, metrics };
  }

  function selectionSort(arr, compareFn) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    const a = arr.slice();
    const n = a.length;
    for (let i = 0; i < n - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < n; j++) {
        metrics.comparisons++;
        if (compareFn(a[j], a[minIdx]) < 0) minIdx = j;
      }
      if (minIdx !== i) {
        const tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp;
        metrics.swaps++;
      }
    }
    endMetrics(metrics);
    return { array: a, metrics };
  }

  function insertionSort(arr, compareFn) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    const a = arr.slice();
    for (let i = 1; i < a.length; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= 0) {
        metrics.comparisons++;
        if (compareFn(a[j], key) > 0) {
          a[j + 1] = a[j];
          metrics.swaps++;
          j--;
        } else break;
      }
      a[j + 1] = key;
    }
    endMetrics(metrics);
    return { array: a, metrics };
  }

  function mergeSort(arr, compareFn) {
    const metrics = makeMetrics();
    const a = arr.slice();
    startMetrics(metrics);
    function merge(left, right) {
      const out = [];
      let i = 0, j = 0;
      while (i < left.length && j < right.length) {
        metrics.comparisons++;
        if (compareFn(left[i], right[j]) <= 0) out.push(left[i++]);
        else { out.push(right[j++]); metrics.swaps++; }
      }
      return out.concat(left.slice(i)).concat(right.slice(j));
    }
    function ms(a) {
      if (a.length <= 1) return a;
      const mid = Math.floor(a.length / 2);
      return merge(ms(a.slice(0, mid)), ms(a.slice(mid)));
    }
    const sorted = ms(a);
    endMetrics(metrics);
    return { array: sorted, metrics };
  }

  function quickSort(arr, compareFn) {
    const metrics = makeMetrics();
    startMetrics(metrics);
    const a = arr.slice();
    function qs(left, right) {
      if (left >= right) return;
      const pivot = a[Math.floor((left + right) / 2)];
      let i = left, j = right;
      while (i <= j) {
        while (compareFn(a[i], pivot) < 0) { metrics.comparisons++; i++; }
        while (compareFn(a[j], pivot) > 0) { metrics.comparisons++; j--; }
        if (i <= j) {
          [a[i], a[j]] = [a[j], a[i]];
          metrics.swaps++;
          i++; j--;
        }
      }
      if (left < j) qs(left, j);
      if (i < right) qs(i, right);
    }
    qs(0, a.length - 1);
    endMetrics(metrics);
    return { array: a, metrics };
  }

  // Helper compare functions
  const compareByTime = (a, b) => (a.time || 0) - (b.time || 0);
  const compareByName = (a, b) => a.name.localeCompare(b.name);
  const compareByNewest = (a, b) => (b.id || 0) - (a.id || 0); // id as proxy for newness
  const compareByPopularity = (a, b) => (b.calories || 0) - (a.calories || 0); // example

  // ------------------------
  // CO2: Abstract Data Types - Linked Lists
  // ------------------------

  class SinglyLinkedListNode {
    constructor(value) { this.value = value; this.next = null; }
  }

  class SinglyLinkedList {
    constructor() { this.head = null; this.length = 0; }
    insertAtHead(value) {
      const node = new SinglyLinkedListNode(value);
      node.next = this.head;
      this.head = node;
      this.length++;
    }
    insertAtTail(value) {
      const node = new SinglyLinkedListNode(value);
      if (!this.head) { this.head = node; this.length++; return; }
      let cur = this.head;
      while (cur.next) cur = cur.next;
      cur.next = node;
      this.length++;
    }
    delete(value) {
      if (!this.head) return false;
      if (this.head.value === value) { this.head = this.head.next; this.length--; return true; }
      let cur = this.head;
      while (cur.next && cur.next.value !== value) cur = cur.next;
      if (cur.next && cur.next.value === value) { cur.next = cur.next.next; this.length--; return true; }
      return false;
    }
    search(value) {
      let cur = this.head;
      while (cur) {
        if (cur.value === value) return cur;
        cur = cur.next;
      }
      return null;
    }
    traverse() {
      const out = [];
      let cur = this.head;
      while (cur) { out.push(cur.value); cur = cur.next; }
      return out;
    }
    reverse() {
      let prev = null, cur = this.head;
      while (cur) {
        const next = cur.next;
        cur.next = prev;
        prev = cur;
        cur = next;
      }
      this.head = prev;
    }
    detectCycle() {
      let slow = this.head, fast = this.head;
      while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
      }
      return false;
    }
  }

  // Very small DoublyLinkedList for completeness
  class DoublyLinkedListNode {
    constructor(value) { this.value = value; this.next = null; this.prev = null; }
  }
  class DoublyLinkedList {
    constructor() { this.head = null; this.tail = null; this.length = 0; }
    insertAtTail(value) {
      const node = new DoublyLinkedListNode(value);
      if (!this.tail) { this.head = this.tail = node; this.length++; return; }
      this.tail.next = node; node.prev = this.tail; this.tail = node; this.length++;
    }
    toArray() {
      const out = []; let cur = this.head;
      while (cur) { out.push(cur.value); cur = cur.next; }
      return out;
    }
  }

  // ------------------------
  // CO3: Stacks, Queues, Heaps, PriorityQueue
  // ------------------------

  class Stack {
    constructor() { this._ = []; }
    push(x) { this._.push(x); }
    pop() { return this._.pop(); }
    peek() { return this._[this._.length - 1]; }
    size() { return this._.length; }
    toArray() { return this._.slice().reverse(); }
  }

  class Queue {
    constructor() { this._ = []; }
    enqueue(x) { this._.push(x); }
    dequeue() { return this._.shift(); }
    peek() { return this._[0]; }
    size() { return this._.length; }
    toArray() { return this._.slice(); }
  }

  class Deque {
    constructor() { this._ = []; }
    pushFront(x) { this._.unshift(x); }
    pushBack(x) { this._.push(x); }
    popFront() { return this._.shift(); }
    popBack() { return this._.pop(); }
    size() { return this._.length; }
  }

  class MinHeap {
    constructor(compareFn = (a, b) => a - b) {
      this.heap = []; this.compare = compareFn;
    }
    parent(i) { return Math.floor((i - 1) / 2); }
    left(i) { return 2 * i + 1; }
    right(i) { return 2 * i + 2; }
    insert(item) {
      this.heap.push(item);
      let i = this.heap.length - 1;
      while (i > 0 && this.compare(this.heap[i], this.heap[this.parent(i)]) < 0) {
        [this.heap[i], this.heap[this.parent(i)]] = [this.heap[this.parent(i)], this.heap[i]];
        i = this.parent(i);
      }
    }
    peek() { return this.heap[0]; }
    extract() {
      if (this.heap.length === 0) return null;
      if (this.heap.length === 1) return this.heap.pop();
      const root = this.heap[0];
      this.heap[0] = this.heap.pop();
      this.heapify(0);
      return root;
    }
    heapify(i) {
      const l = this.left(i), r = this.right(i);
      let smallest = i;
      if (l < this.heap.length && this.compare(this.heap[l], this.heap[smallest]) < 0) smallest = l;
      if (r < this.heap.length && this.compare(this.heap[r], this.heap[smallest]) < 0) smallest = r;
      if (smallest !== i) {
        [this.heap[i], this.heap[smallest]] = [this.heap[smallest], this.heap[i]];
        this.heapify(smallest);
      }
    }
    size() { return this.heap.length; }
    toArray() { return this.heap.slice(); }
  }

  // PriorityQueue using MinHeap by default with comparator on priority prop
  class PriorityQueue {
    constructor(priorityFn = item => item.priority || 0) {
      this.pq = new MinHeap((a, b) => priorityFn(a) - priorityFn(b));
    }
    push(item) { this.pq.insert(item); }
    pop() { return this.pq.extract(); }
    peek() { return this.pq.peek(); }
    size() { return this.pq.size(); }
  }

  // ------------------------
  // CO4: Hash-based data structures (chaining)
  // ------------------------

  class HashTableChaining {
    constructor(size = 256) {
      this.size = size;
      this.buckets = Array.from({ length: this.size }, () => []);
    }
    _hash(key) {
      if (typeof key !== 'string') key = JSON.stringify(key);
      let h = 5381;
      for (let i = 0; i < key.length; i++) h = ((h << 5) + h) + key.charCodeAt(i);
      return Math.abs(h % this.size);
    }
    set(key, value) {
      const idx = this._hash(key);
      const bucket = this.buckets[idx];
      const found = bucket.find(e => e.key === key);
      if (found) found.value = value;
      else bucket.push({ key, value });
    }
    get(key) {
      const idx = this._hash(key);
      const bucket = this.buckets[idx];
      const found = bucket.find(e => e.key === key);
      return found ? found.value : undefined;
    }
    delete(key) {
      const idx = this._hash(key);
      const bucket = this.buckets[idx];
      const i = bucket.findIndex(e => e.key === key);
      if (i > -1) { bucket.splice(i, 1); return true; }
      return false;
    }
    has(key) { return this.get(key) !== undefined; }
  }

  // ------------------------
  // CO5: Practical applications of linear data structures
  // ------------------------

  // Evaluate postfix expression (RPN) — stack usage
  function evaluatePostfix(expr) {
    const ops = {
      '+': (a, b) => a + b,
      '-': (a, b) => a - b,
      '*': (a, b) => a * b,
      '/': (a, b) => a / b,
      '^': (a, b) => Math.pow(a, b)
    };
    const st = new Stack();
    const tokens = expr.trim().split(/\s+/);
    for (const t of tokens) {
      if (!isNaN(parseFloat(t))) st.push(parseFloat(t));
      else if (ops[t]) {
        const b = st.pop(); const a = st.pop();
        st.push(ops[t](a, b));
      } else throw new Error('Unknown token ' + t);
    }
    return st.pop();
  }

  // Reverse using stack
  function reverseUsingStack(arr) {
    const st = new Stack();
    arr.forEach(x => st.push(x));
    const out = [];
    while (st.size()) out.push(st.pop());
    return out;
  }

  // Sliding window maximum using deque (O(n))
  function slidingWindowMax(nums, k) {
    if (!Array.isArray(nums) || k <= 0) return [];
    const dq = []; // will store indices
    const res = [];
    for (let i = 0; i < nums.length; i++) {
      while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
      dq.push(i);
      if (dq[0] <= i - k) dq.shift();
      if (i >= k - 1) res.push(nums[dq[0]]);
    }
    return res;
  }

  // Simulate a task queue (basic)
  function simulateTaskQueue(tasks) {
    const q = new Queue();
    const completed = [];
    tasks.forEach(t => q.enqueue(t));
    while (q.size()) {
      const t = q.dequeue();
      // task is object { id, duration, priority? } — simulation instant complete
      completed.push({ id: t.id, finishedAt: Date.now(), info: t });
    }
    return completed;
  }

  // ------------------------
  // CO6: Runner & UI Integration
  // ------------------------

  // Generic runAlgorithm - executes a named algorithm and returns results + metrics + CO mapping
  function runAlgorithm(name, payload = {}) {
    name = String(name).toLowerCase();
    switch (name) {
      // Searching
      case 'linearsearch': {
        const q = payload.query || payload;
        const res = linearSearch(q);
        return { co: 'CO1', algorithm: 'Linear Search', input: q, ...res };
      }
      case 'binarysearch': {
        // binary search by name requires sorted by name
        const sorted = DATA.slice().sort(compareByName);
        const res = binarySearchByName(sorted, payload.query || payload);
        return { co: 'CO1', algorithm: 'Binary Search (by name)', input: payload.query || payload, ...res };
      }

      // Sorting
      case 'bubblesort': return { co: 'CO1', algorithm: 'Bubble Sort', ...bubbleSort(DATA, compareByTime) };
      case 'selectionsort': return { co: 'CO1', algorithm: 'Selection Sort', ...selectionSort(DATA, compareByTime) };
      case 'insertionsort': return { co: 'CO1', algorithm: 'Insertion Sort', ...insertionSort(DATA, compareByTime) };
      case 'mergesort': return { co: 'CO1', algorithm: 'Merge Sort', ...mergeSort(DATA, compareByTime) };
      case 'quicksort': return { co: 'CO1', algorithm: 'Quick Sort', ...quickSort(DATA, compareByTime) };

      // Data structure demos
      case 'reverseusingstack': return { co: 'CO5', algorithm: 'Reverse Using Stack', result: reverseUsingStack(payload.arr || []), metrics: {} };
      case 'evaluatepostfix': return { co: 'CO5', algorithm: 'Evaluate Postfix', result: evaluatePostfix(payload.expr), metrics: {} };
      case 'slidingwindowmax': return { co: 'CO5', algorithm: 'Sliding Window Max', result: slidingWindowMax(payload.arr, payload.k), metrics: {} };

      default:
        throw new Error('Unknown algorithm: ' + name);
    }
  }

  // Convenient runSort mapped from your UI select values to algorithms
  const sortMap = {
    'popular': 'quicksort', // popularity -> quicksort by popularity comparator (we'll use calories as proxy)
    'newest': 'quicksort', // quicksort with newest comparator (we'll pass comparator)
    'quickest': 'mergesort', // merge is good for stability and performance
    'easiest': 'insertionsort' // small lists: insertion is fine
  };

  // Run sort and then call your existing display functions if available
  function runSortFromUI(optionValue) {
    const opt = optionValue || 'popular';
    // choose comparator
    let comparator = compareByTime;
    if (opt === 'popular') comparator = compareByPopularity;
    else if (opt === 'newest') comparator = compareByNewest;
    else if (opt === 'quickest') comparator = compareByTime;
    else if (opt === 'easiest') comparator = compareByTime;
    // Use quickSort for popular/newest, merge for quickest, insertion for easiest
    let res;
    if (opt === 'popular' || opt === 'newest') res = quickSort(DATA, comparator);
    else if (opt === 'quickest') res = mergeSort(DATA, comparator);
    else if (opt === 'easiest') res = insertionSort(DATA, comparator);
    // Place sorted results into STATE.filteredRecipes and refresh UI
    STATE.filteredRecipes = res.array.slice();
    if (typeof displayRecipes === 'function') {
      displayRecipes(); // your existing function should read from STATE.filteredRecipes or appState.filteredRecipes
    } else {
      // Fallback: try to call your global function via appState if exists
      if (typeof window.displayRecipes === 'function') window.displayRecipes();
    }
    return res;
  }

  // searchAndFilter uses linear search then sets your appState / UI
  function searchAndFilter(query) {
    const { results, metrics } = linearSearch(String(query || '').trim());
    // set state (attempt to use your appState if present)
    if (typeof appState !== 'undefined') {
      appState.filteredRecipes = results;
      appState.displayedRecipes = Math.max(12, results.length);
    } else {
      STATE.filteredRecipes = results;
    }
    // call your UI functions if present
    if (typeof displaySearchResults === 'function') displaySearchResults();
    if (typeof displayRecipes === 'function') displayRecipes();
    return { results, metrics };
  }

  // Favorites: maintain hash table for O(1) lookup + array persistence
  const favoritesTable = new HashTableChaining(1024);
  function initFavoritesHash() {
    const favs = (typeof appState !== 'undefined' && Array.isArray(appState.favorites)) ? appState.favorites : STATE.favorites;
    favs.forEach(id => favoritesTable.set(id, true));
  }
  function isFavorite(id) { return !!favoritesTable.get(id); }
  function toggleFavoriteDSA(id) {
    if (isFavorite(id)) { favoritesTable.delete(id); }
    else favoritesTable.set(id, true);
    // keep your persistent array in sync
    if (typeof appState !== 'undefined') {
      if (!Array.isArray(appState.favorites)) appState.favorites = [];
      const idx = appState.favorites.indexOf(id);
      if (idx > -1) appState.favorites.splice(idx, 1);
      else appState.favorites.push(id);
      localStorage.setItem('recipeNestFavorites', JSON.stringify(appState.favorites));
    } else {
      const idx = STATE.favorites.indexOf(id);
      if (idx > -1) STATE.favorites.splice(idx, 1);
      else STATE.favorites.push(id);
      localStorage.setItem('recipeNestFavorites', JSON.stringify(STATE.favorites));
    }
  }

  // Recent recipes: store as SinglyLinkedList (most recent at head)
  const recentList = new SinglyLinkedList();
  function initRecentList() {
    const rec = (typeof appState !== 'undefined' && Array.isArray(appState.recentRecipes)) ? appState.recentRecipes : STATE.recentRecipes;
    rec.forEach(id => recentList.insertAtTail(id)); // preserve order
  }
  function addRecentRecipe(id) {
    // if exists remove old occurrence then insert at head
    recentList.delete(id);
    recentList.insertAtHead(id);
    // persist to localStorage like your app probably does
    const arr = recentList.traverse();
    localStorage.setItem('recipeNestRecent', JSON.stringify(arr));
    if (typeof displayRecent === 'function') displayRecent(); // optional
  }

  // Expose small helper to open recipe and add to recent
  function openRecipeAndMarkRecent(id) {
    if (typeof openRecipeModal === 'function') openRecipeModal(id);
    addRecentRecipe(id);
  }

  // Expose the DSA_CO object globally
  window.DSA_CO = {
    // CO1
    linearSearch,
    binarySearchByName,
    bubbleSort, selectionSort, insertionSort, mergeSort, quickSort,
    // CO2
    SinglyLinkedList, DoublyLinkedList,
    // CO3
    Stack, Queue, Deque, MinHeap, PriorityQueue,
    // CO4
    HashTableChaining,
    // CO5
    evaluatePostfix, reverseUsingStack, slidingWindowMax, simulateTaskQueue,
    // CO6
    runAlgorithm, runSortFromUI, searchAndFilter,
    // favorites / recent helpers
    toggleFavoriteDSA, isFavorite, initFavoritesHash, openRecipeAndMarkRecent,
    // convenience run that returns human readable explanation
    run: function(name, payload) {
      try {
        const out = runAlgorithm(name, payload);
        out.explanation = `Executed ${out.algorithm} — mapped to ${out.co}. See CO mapping in comments.`;
        return out;
      } catch (e) {
        return { error: e.message };
      }
    }
  };

  // ------------------------
  // Attach to page UI elements (non-invasive)
  // ------------------------
  function attachUIHooks() {
    // sort select
    const sortSelect = document.getElementById('sortRecipes');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        runSortFromUI(e.target.value);
      });
    }

    // hero/main search: override to use DSA search (linear)
    const heroBtn = document.getElementById('heroSearchBtn');
    const heroInput = document.getElementById('heroSearchInput');
    if (heroBtn && heroInput) {
      heroBtn.addEventListener('click', () => {
        const q = heroInput.value.trim();
        if (q) {
          searchAndFilter(q);
          // scroll to recipes region
          const recipesEl = document.getElementById('recipes');
          if (recipesEl) recipesEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
      heroInput.addEventListener('keypress', (ev) => {
        if (ev.key === 'Enter') {
          const q = heroInput.value.trim();
          if (q) { searchAndFilter(q); const recipesEl = document.getElementById('recipes'); if (recipesEl) recipesEl.scrollIntoView({ behavior: 'smooth' }); }
        }
      });
    }

    // main search overlay
    const mainBtn = document.getElementById('mainSearchBtn');
    const mainInput = document.getElementById('mainSearchInput');
    if (mainBtn && mainInput) {
      mainBtn.addEventListener('click', () => {
        const q = mainInput.value.trim();
        if (q) searchAndFilter(q);
      });
      mainInput.addEventListener('keypress', (ev) => {
        if (ev.key === 'Enter') {
          const q = mainInput.value.trim();
          if (q) searchAndFilter(q);
        }
      });
    }

    // Hook recipe card clicks to mark recent (if your cards call openRecipeModal directly elsewhere this is a safe extra)
    document.addEventListener('click', (e) => {
      const card = e.target.closest('.recipe-card, .search-result-item, .featured-card');
      if (card) {
        const id = parseInt(card.dataset.id || card.getAttribute('data-id'));
        if (id) addRecentRecipe(id);
      }
    });

    // Initialize favorites hash from persisted appState
    try { initFavoritesHash(); } catch (e) { /* ignore */ }

    // Initialize recent list from persisted state
    try { initRecentList(); } catch (e) { /* ignore */ }
  }

  // Try to attach once DOM is ready — if your existing script runs after DOM load this is fine too
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachUIHooks);
  else attachUIHooks();

  // Export some small logs so student / TA can verify quickly
  console.info('DSA_CO ready — functions available at window.DSA_CO');
  console.info('Examples: DSA_CO.run(\"quicksort\"), DSA_CO.run(\"linearsearch\", { query: \"pizza\" })');

})(); // end IIFE