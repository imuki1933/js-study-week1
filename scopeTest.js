const globalText = "外側";

function checkScope() {
  const localText = "内側";
  console.log(globalText); // 表示される？
  console.log(localText);  // 表示される？
}

checkScope();
console.log(localText); // ここで何が起きる？