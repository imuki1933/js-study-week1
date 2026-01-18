function multiply(A,B){
  return A * B;
}

console.log(`150*3は、${multiply(150,3)}でした！`)

function getTaxIncluded(price){
  return Math.floor(price + price*0.1);
}
console.log(`1000円の税込価格は、${getTaxIncluded(1000)}でした！`);
