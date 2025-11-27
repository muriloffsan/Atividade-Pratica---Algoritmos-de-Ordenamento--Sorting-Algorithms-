// ==============================
// Função para obter os números digitados
// ==============================
function getNumbers() {
  const input = document.getElementById("inputNumbers").value;

  if (!input.trim()) {
    alert("Digite uma sequência de números!");
    return [];
  }

  return input.split(",").map(num => Number(num.trim()));
}

// ==============================
// Função para exibir resultados na tela
// ==============================
function displayResults(original, sorted) {
  document.getElementById("originalList").textContent = original.join(", ");
  document.getElementById("sortedList").textContent = sorted.join(", ");
}

// ==============================
// BUBBLE SORT
// ==============================
function bubbleSort(arr) {
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }

  return arr;
}

// ==============================
// SELECTION SORT
// ==============================
function selectionSort(arr) {
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let minIndex = i;

    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    let temp = arr[i];
    arr[i] = arr[minIndex];
    arr[minIndex] = temp;
  }

  return arr;
}

// ==============================
// INSERTION SORT
// ==============================
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let current = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = current;
  }

  return arr;
}

// ==============================
// MERGE SORT
// ==============================
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  let result = [];
  let i = 0, j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

// ==============================
// Funções chamadas pelos botões
// ==============================
function runBubbleSort() {
  const original = getNumbers();
  const sorted = bubbleSort([...original]);
  displayResults(original, sorted);
}

function runSelectionSort() {
  const original = getNumbers();
  const sorted = selectionSort([...original]);
  displayResults(original, sorted);
}

function runInsertionSort() {
  const original = getNumbers();
  const sorted = insertionSort([...original]);
  displayResults(original, sorted);
}

function runMergeSort() {
  const original = getNumbers();
  const sorted = mergeSort([...original]);
  displayResults(original, sorted);
}
