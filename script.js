const digitalClock = () => {
  let date = new Date();
  let hours = date.getHours();
  let minutes = date.getMinutes();
  let seconds = date.getSeconds();

  //if the value is less than 10 Add the zero
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Get clock element
  let clock = document.getElementById("clock");
  clock.innerHTML = `${hours} : ${minutes} : ${seconds}`; 
};

  //Initial call the to display clock immediatly
  digitalClock();

  //update time every seconds
  setInterval(digitalClock, 1000);
