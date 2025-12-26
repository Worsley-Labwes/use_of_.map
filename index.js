const student = ["2020-1-11", "2021-2-09", "2022-3-15"];
const formattedDates = student.map(Dates);
 function Dates(element){
   const parts = element.split("-");
   return `${parts[2]}/${parts[1]}/${parts[0]}`
 }

 console.log(formattedDates);