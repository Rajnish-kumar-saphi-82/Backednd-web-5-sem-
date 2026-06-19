// setTimeout(() => {
//   console.log("Hello world")
// }, 2000)
//
// console.log("End of the program");
//

// micro task
const promiseExample = () => new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("failed!!");
  }, 1000)
})

const foo = async () => {
  console.log("done!!")

  try {
    const ans = await promiseExample();
    console.log(ans)
  } catch (error) {
    console.log(error);
  }
}

foo()


console.log("after promise");