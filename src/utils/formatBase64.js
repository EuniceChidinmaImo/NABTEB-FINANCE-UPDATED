import logo from '../Assets/logo1 1.png';

export function imageToBase64() {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(logo);
  
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
}


// export const fileFormatter = () => {
//     imageToBase64()
//       .then((base64String) => {
//         console.log(base64String);
//         // Do something with the base64 string, like display it in an image element
//       })
//       .catch((error) => {
//         console.error('Error converting image to base64:', error);
//     });
// }