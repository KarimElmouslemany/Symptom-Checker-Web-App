document.addEventListener("DOMContentLoaded", () => {
  const signOut_button = document.getElementById("singout_button").addEventListener("click",function(){
      signout();
  }) 
});

async function signout() {
  try {
    const response = await fetch("/auth_signout",{
      method: "POST",
      headers:{
        "Content-Type": "application/json",
      },
    });
    const data = await response.json();
    console.log("this is in singout " ,data);
    if(data.checker === true){
      window.location.href = "index.html";
    }
    
  } catch (err) {
    console.error("Sign out failed:", err);
    alert("Something went wrong with signing out. Please try again.");
  }
}
