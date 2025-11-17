
"use strict"

import { getData } from "./store/getdata.js";
import { card } from "./components/card.js";

const productData = await getData ("products")

//render card products
const containercard = document.getElementById ("container-card");

productData.map (products => {
    containercard.innerHTML +=card (products);
})







