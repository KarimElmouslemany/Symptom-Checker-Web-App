main();
async function checker() {
  try {
    const response = await fetch("/auth");
    const data = await response.json();
    console.log("this is data checker " , data.checker);
    if(data.checker != true){
      window.location.href = "index.html";
      console.log("user is not valid and is not welcome in here");
    }else{
      console.log("user is valid and is allowed in ");
    }
  } catch (error) {
    console.log(error);
  }
}

async function main() {
  await checker();
}
