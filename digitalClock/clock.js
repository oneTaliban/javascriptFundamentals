function updateClock(){
    const now = new Date();
    let hours = now.getUTCHours();
    const minutes = now.getUTCMinutes().toString().padStart(2, 0);
    const seconds = now.getUTCSeconds().toString().padStart(2, 0);
    const meridem = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12 ;
    hours = hours.toString().padStart(2, 0);
    const timeString = `${hours}:${minutes}:${seconds} ${meridem}`;
    document.getElementById(`clock`).textContent = timeString;
}
updateClock();
setInterval(updateClock, 1000);