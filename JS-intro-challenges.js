// Challenge 1 and 2
// let massMark = 78;
// let heightmark = 1.69;
// let massjohn = 92;
// let heightjohn = 1.95;

// let markBMI = massMark / (heightmark * heightmark);
// let johnBMI = massjohn / (heightjohn * heightjohn);

// console.log("Mark BMI", markBMI);
// console.log("John BMI", johnBMI);

// if (markBMI > johnBMI) {
//   console.log(`Mark's BMI {${markBMI}} is higher than John's {${johnBMI}}!`);
// } else {
//   console.log(`John's BMI ${johnBMI} is higher than Mark's {${markBMI}}!`);
// }

// Challenge 3
// console.log("\n---------------");
// let dolphins = (96 + 108 + 89) / 3;
// let koalas = (88 + 91 + 110) / 3;

// if (dolphins > koalas) {
//   console.log("Dolphins win the trophy");
// } else if (koalas > dolphins) {
//   console.log("Koalas win the trophy");
// } else {
//   console.log("Both win the trophy");
// }

// Challenge 4
// console.log("\n---------------");
// const prompt = require("prompt-sync")();
// const bill = Number(prompt("Enter bill: "));
// let tip;

// if (bill >= 50 && bill <= 300) {
//   tip = (bill * 15) / 100;
// } else if (bill > 300) {
//   tip = (bill * 20) / 100;
// }
// console.log("Tip amount: ", tip);

// Challenge 5
// console.log("\n---------------");
// const avg = (s1, s2, s3) => {
//   return (s1 + s2 + s3) / 3;
// };
// let scoreDolphins = avg(44, 23, 71);
// let scoreKoalas = avg(65, 54, 49);

// const checkWinner = (avgDolphins, avgKoalas) => {
//   if (avgDolphins >= avgKoalas) {
//     console.log(`Dolphins win (${avgDolphins} vs. ${avgKoalas})`);
//   } else if (avgKoalas >= avgDolphins) {
//     console.log(`Koalas win (${avgKoalas} vs. ${avgDolphins})`);
//   } else {
//     console.log("No team wins...");
//   }
// };
// checkWinner(scoreDolphins, scoreKoalas);

// Challenge 6
// console.log("\n---------------");
// const tipCalc = (bills) => {
//   let tips = [];
//   for (let i = 0; i < bills.length; i++) {
//     if (bills[i] >= 50 && bills[i] <= 300) {
//       tips[i] = (bills[i] * 15) / 100;
//     } else if (bills[i] > 300) {
//       tips[i] = (bills[i] * 20) / 100;
//     } else {
//       tips[i] = "not applicable";
//     }
//   }
//   return tips;
// };
// let bills = [125, 555, 44];
// let tips = tipCalc(bills);
// console.log("Bills: ", bills, " Tips: ", tips);

// Challenge 6
console.log("\n---------------");
const mark = {
  fullname: "Mark",
  mass: 33,
  height: 5.4,
  calcbmi: function () {
    return this.mass / (this.height * 2);
  },
};
const john = {
  fullname: "John",
  mass: 32,
  height: 5,
  calcbmi: function () {
    return this.mass / (this.height * 2);
  },
};
let mbmi = mark.calcbmi();
let jbmi = john.calcbmi();

if (mbmi > jbmi) {
  console.log(`Mark's BMI ${mbmi} is higher than John's ${jbmi}!`);
} else {
  console.log(`John's BMI ${jbmi} is higher than Mark's ${mbmi}!`);
}
