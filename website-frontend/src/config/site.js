// Clinic details used across the site. Change them here.
// index.html holds static JSON-LD that cannot import this file, so keep its phone number
// and addresses in step by hand.
export const SITE_URL = "https://kanishkhomeopathy.com";

export const PHONE_DIGITS = "9548489614"; // wa.me links
export const PHONE_E164 = "+919548489614"; // tel: links and analytics
export const PHONE_DISPLAY = "+91 9548489614"; // text shown on the page
export const PHONE_SCHEMA = "+91-9548489614"; // JSON-LD

// Clinic locations shown as map cards. To add another clinic, add one more entry here.
//  - mapQuery: address text or "lat,lng" used for the embedded map and the directions link
//  - placeUrl (optional): link to the clinic's own Google Maps listing
export const CLINIC_LOCATIONS = [
  {
    id: "gaur-city-galleria",
    name: "Galleria Market, Gaur City 2",
    address: "Shop no. FF-20, Galleria Market, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009",
    // Coordinates of the clinic's Google Business listing (same listing the footer links to)
    mapQuery: "28.6191355,77.4236895",
    placeUrl:
      "https://www.google.com/maps/place/KANISHK+HOMEOPATHY/@28.619122,77.4234468,21z/data=!4m9!1m2!2m1!1sShop+no.+FF-20,+Galleria+Market,+Gaur+City+2,+Greater+Noida,+Ghaziabad,+Uttar+Pradesh+201009!3m5!1s0x390cefd1d4fd849b:0x5fc787beb79b5299!8m2!3d28.6191355!4d77.4236895!16s%2Fg%2F11f8nr0hk1",
  },
  {
    id: "palm-street",
    name: "Palm Street Shopping Complex",
    address: "Shop 37, 1st Floor, Palm Street Shopping Complex, Greater Noida West, U.P - 201009",
    mapQuery: "Shop 37, 1st Floor, Palm Street Shopping Complex, Greater Noida West, Uttar Pradesh 201009",
  },
];
