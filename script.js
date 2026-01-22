function solve() {
  const door = Number(document.getElementById("door").value);
  const result = document.getElementById("result");

  if (!door || door < 1 || door > 100) {
    result.textContent = "Enter a valid door (1–100)";
    return;
  }

  if (door >= 99) {
    result.textContent = "Rush cannot spawn anymore.";
    return;
  }

  if (door >= 90) {
    result.textContent = "Rush is VERY likely within the next 1–2 doors.";
  } else if (door >= 10) {
    result.textContent = "Rush is likely within the next 3–7 doors.";
  } else {
    result.textContent = "Rush is unlikely, but possible after a few doors.";
  }
}
