// // 【作成するもの：お買い物シミュレーター】
// // 「商品リストから物を選び、消費税を計算し、残金が足りるか判定する」ツールを作ります。

// データの準備（配列とオブジェクト）
// items という名前の配列を作ってください。
// その中に、{ name: "りんご", price: 150 } のような商品のオブジェクトを3つ以上入れてください。
items = [
  { name: "りんご", price: 150 },
  {name: "ホットドッグ", price: 300 },
  {name: "ラーメン", price: 900}
]

// 計算機能の作成（関数）
// 商品価格を受け取り、10%の税込み価格を返す関数 calculateTotal を作ります。
function calculateTotal(priceAddTax){
  return Math.floor(priceAddTax + priceAddTax * 0.1 );
}

// シミュレーションロジック（変数と演算）
// 自分の wallet（所持金）を let で宣言します（例: 1000）。
// 好きな商品を配列から1つ選び、その税込み価格を wallet から引きます。
let wallet = 1000;
// wallet = wallet - calculateTotal(items[2].price);

// items 配列の中身をすべてループして（あるいは1つずつ足して）、全商品の合計金額（税込み）を計算してください。
// 所持金 wallet からその全合計を引き、買えるか買えないか判定して表示してください。
let total = 0;
for (let i = 0; i < items.length; i++) {
  total = total + items[i].price;
}
total = calculateTotal(total)

if (wallet - total > 0) {
  console.log(`商品は合計${total}円でした。全て購入可能です。`)
} else {
  console.log(`所持金で商品を全て購入することができませんでした。あと${(wallet - total)* -1}円必要です。`)
}