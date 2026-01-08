
const currentYear = new Date().getFullYear();
export const monthData = [
  {label: "January", value: `01/01/${currentYear}` },
  {label: "February", value: `02/01/${currentYear}`},
  {label: "March", value: `03/01/${currentYear}`},
  {label: "April", value: `04/01/${currentYear}`},
  {label: "May", value: `05/01/${currentYear}`},
  {label: "June", value: `06/01/${currentYear}`},
  {label: "July", value: `07/01/${currentYear}`},
  {label: "August", value: `08/01/${currentYear}`},
  {label: "September", value: `09/01/${currentYear}`},
  {label: "October", value: `10/01/${currentYear}`},
  {label: "November", value: `11/01/${currentYear}`},
  {label: "December", value: `12/01/${currentYear}`},
];

export const monthList = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const convertDate = (date) => {
    const newDate = new Date(date);
    const [month, day, year] = [newDate.getMonth(), newDate.getDate(), newDate.getFullYear(), newDate.getDay()];
    const dateString = `${day} ${monthList[month]} ${year}`
    return dateString;
}

export function createDateFromString(dateString) {
    const [day, month, year] = dateString.split('/').map(Number);
    return new Date(year, month - 1, day); // Month is 0-indexed
}

export function formatDateString(dateString) {
    // Parse the date string
    const date = new Date(dateString);
  
    // Extract components
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
  
    // Convert hours from 24-hour to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12;
  
    // Pad minutes and seconds with leading zeros if necessary
    const paddedMinutes = minutes < 10 ? `0${minutes}` : minutes;
    const paddedSeconds = seconds < 10 ? `0${seconds}` : seconds;
  
    // Construct the formatted date and time string
    const formattedDate = `${month}/${day}/${year} ${hours}:${paddedMinutes}:${paddedSeconds} ${ampm}`;
    
    return formattedDate;
}

export function convertCurrencyStringToNumber(stringNumber) {
    // Remove dollar sign and commas from the string
    const cleanedString = stringNumber.replace(/[₦,]/g, '');
    
    // Convert the cleaned string to a number
    return parseFloat(cleanedString);
}


export function convertDateFormat(dateString) {
    // Split the date string into an array using "/" as the delimiter
    const dateParts = dateString.split("-");
    // Ensure all parts are present and numeric
    if (dateParts.length !== 3 || !dateParts.every(part => !isNaN(part))) {
      return null; // Handle invalid format
    }
    // Extract year, month, and day
    const year = dateParts[0];
    const month = parseInt(dateParts[1]) - 1; // Month is zero-indexed in JavaScript
    const day = dateParts[2];
  
    // Create a new Date object
    const date = new Date(year, month, day);
  
    // Format the date in MM/DD/YYYY format
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  }
  
  