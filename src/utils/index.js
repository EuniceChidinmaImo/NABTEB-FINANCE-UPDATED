import { useEffect, useState } from "react";

export function number2text(value) {
    var fraction = Math.round(frac(value)*100);
    var f_text  = "";

    if(fraction > 0) {
        f_text = "And "+convert_number(fraction)+" Kobo";
    }

    return convert_number(value)+" Naira "+f_text+" Only";
}

function frac(f) {
    return f % 1;
}

function convert_number(number){
    if ((number < 0) || (number > 999999999)) 
    { 
        return "NUMBER OUT OF RANGE!";
    }
    var Gn = Math.floor(number / 1000000);  
    number -= Gn * 1000000; 
    var kn = Math.floor(number / 100000);    
    number -= kn * 100000; 
    var Hn = Math.floor(number / 1000);   
    number -= Hn * 1000; 
    var Dn = Math.floor(number / 100);   
    number = number % 100;    
    var tn= Math.floor(number / 10); 
    var one=Math.floor(number % 10); 
    var res = ""; 

    if (Gn>0) 
    { 
        res += (convert_number(Gn) + " Million"); 
    } 
    if (kn>0) 
    { 
            res += (((res=="") ? "" : " ") + 
            convert_number(kn) + " Hundred Thousand"); 
    } 
    if (Hn>0) 
    { 
        res += (((res=="") ? "" : " ") +
            convert_number(Hn) + " Thousand"); 
    } 

    if (Dn) 
    { 
        res += (((res=="") ? "" : " ") + 
            convert_number(Dn) + " Hundred"); 
    } 


var ones = Array("", "One", "Two", "Three", "Four", "Five", "Six","Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen","Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen","Nineteen"); 
var tens = Array("", "", "Twenty", "Thirty", "Fourty", "Fifty", "Sixty","Seventy", "Eighty", "Ninety"); 

    if (tn>0 || one>0)
    { 
        if (!(res=="")) 
        { 
            res += " And "; 
        } 
        if (tn < 2) 
        { 
            res += ones[tn * 10 + one]; 
        } 
        else 
        { 
            res += tens[tn];
            if (one>0) 
            { 
                res += ("-" + ones[one]); 
            } 
        } 
    }

    if (res=="")
    { 
        res = "zero"; 
    } 
    return res;
}

export const sumTotalMethod = (data, type) => {

    const totalAmount = data?.reduce((sum, item) => {
        // Remove "₦", commas, and parse to float
        let numericValue;
        if(type === "amount"){
            if(typeof item.amount === "string"){
                numericValue = parseFloat(item.amount.replace(/[^0-9.]/g, ""));
            }else{
                numericValue = item.amount;
            }
        }else if(type === "charges"){
            if(typeof item.charges === "string"){
                numericValue = parseFloat(item.charges.replace(/[^0-9.]/g, ""));
            }else {
                numericValue = item.charges;
            }
        }else if(type === "net"){
            if(typeof item.netAmount === "string"){
                numericValue = parseFloat(item.netAmount.replace(/[^0-9.]/g, ""));
            }else {
                numericValue = item.netAmount;
            }
        }
        return sum + numericValue;
    }, 0);
    const formattedTotal = totalAmount?.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return formattedTotal;
}

export function useDebouncedValue(value, delay = 500) {
    const [debouncedValue, setDebouncedValue] = useState(value);
  
    useEffect(() => {
      // Set a timeout to update the debounced value after the delay
      const timeout = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);
  
      // Clear the timeout if value or delay changes, or when the component unmounts
      return () => {
        clearTimeout(timeout);
      };
    }, [value, delay]);
  
    return debouncedValue;
}

// Helper function to parse numeric values that might be strings with currency formatting
export const parseNumericValue = (value) => {
    if (value === null || value === undefined) return 0;
    
    // Convert to string if it's not already
    const valueStr = String(value);
    
    // Remove all non-numeric characters except decimal point
    // This handles currency symbols, commas, spaces, etc.
    const cleanedValue = valueStr.replace(/[^\d.-]/g, '');
    
    // Parse to float and return 0 if result is NaN
    const result = parseFloat(cleanedValue);
    return isNaN(result) ? 0 : result;
};
