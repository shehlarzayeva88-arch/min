function bigest(a, b, c) {
  let max;

  if (a >= b && a >= c) {
    max = a;
  } else if (b >= a && b >= c) {
    max = b;
  } else {
    max = c;
  }

  console.log("Ən böyük ədəd:", max);
}

bigest(10, 15, 5); 