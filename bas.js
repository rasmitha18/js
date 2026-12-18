  const btn = document.getElementById("change");
  const btn1 = document.getElementById("change1");

  btn.addEventListener("click", () => {
    const hue = Math.floor(Math.random() * 360);
    document.body.style.backgroundColor = `hsl(${hue}, 75%, 60%)`;
  });
  btn1.addEventListener("click",()=>{
    document.body.style.backgroundColor="white";
  })
