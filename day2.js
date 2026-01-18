const user = {name: "ikumin", age: 26} ;
const applePrice = 150;
let money = 0 ;
let remaining = 0;


money = money + 200;
remaining = money - applePrice;
let hasMoney = remaining > 100;
console.log(`${user.name}さんの残金は${remaining}円です。`);
console.log(`つまり、所持金は１００円より多い？＝${hasMoney}`);

items = ["ハンバーガー","ジュース","ナゲット"];


if (remaining>=100) {
  console.log("まだ買い物できる！");
  console.log(`${items[2]}も買っちゃお！`);
}else {
  console.log("持ち金が少ない。今日はもう買わないにしよう・・・。");
  console.log(`今度は${items[0]}食べようね`);
}


