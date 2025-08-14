const labels = document.querySelectorAll(".form-control label");

labels.forEach((label) => {
  label.innerHTML = label.innerText
    .split("")
    .map(
      (letter, idx) =>
        `<span style="transition-delay: ${idx * 50}ms">${letter}</span>`
    )
    .join("");
});
/*
  Description:
  This app animates the labels of form controls by wrapping each letter in a <span> element with a staggered transition delay. 
  When the form is displayed, the label letters appear to "wave" in sequence, creating an engaging visual effect for users interacting with the form.
*/
