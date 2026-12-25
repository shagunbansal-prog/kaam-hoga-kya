function getQueueStatus(minutes) {
  if (minutes < 30) {
    return "Green";
  }
  if (minutes <= 120) {
    return "Yellow";
  }
  return "Red";
}

console.log(getQueueStatus(10));
console.log(getQueueStatus(60));
console.log(getQueueStatus(150));