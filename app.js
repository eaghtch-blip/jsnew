let positionLatitude =  8; //широта текущего положения
let positionLongitude = -4; //долгота текущего полложения
let addressLatitude = 2 ; //широта пункта назначения
let adressLongitude = 10; //долгота пункта назначения
const shortestWay = Math.sqrt((positionLatitude + positionLongitude)**2 +(addressLatitude + adressLongitude)**2);
console.log(shortestWay)