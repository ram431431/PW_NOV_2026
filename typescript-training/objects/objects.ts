//Object : A collection of key-value pairs where keys are strings and values can be of any type.


//1. Storing the data inside the object 
interface empInfo {
    "id": number,
    "name": string,
    "visa"?: boolean,
    "salary"?:number, //Question mark represents an optional parameter. 
    "address": {
        "city": string,
        "zip": number
    }
}

let empData: empInfo = {
    "id": 1234,
    "name": "Bharath",
    "visa": false,
    "address": {
        "city": "Hyd",
        "zip": 500081
    }
}

//2. Accessing the data from the object
console.log(empData.id); // Accessing the id
console.log(empData.address.city); // Accessing the city
console.log(empData["address"]["zip"]); // Accessing the zip code

//3. Adding additional properties to the existing object 
empData.salary = 200000;
console.log(empData);

//4. Update the existing property within the object. 
empData.id = 1235;
console.log(empData);

//5. Deleting the existing property from the object 
delete empData.visa;
console.log(empData);

//6. Check if the property exists inside the object. 
console.log("city" in empData.address);
console.log("visa" in empData);

//7. Get all the keys from the object. 
console.log(Object.keys(empData));
console.log(Object.keys(empData.address));

//8. Get all the values from the object. 
console.log(Object.values(empData));
console.log(Object.values(empData.address));


//9. Get all the entries (key-value pairs) from the object. 
console.log(Object.entries(empData));
console.log(Object.entries(empData.address));

//10. Iterate all the keys and values from the object by using a `for-in` loop. 

for (let key in empData) {
    console.log(`${key}: ${empData[key as keyof empInfo]}`);
}
for (let key in empData.address) {
    console.log(`${key}: ${empData.address[key as keyof typeof empData.address]}`);
}

//11. Verify the data type of a specific property within the object. 
console.log(typeof empData.id);
console.log(typeof empData.address);

//12. Merging two objects together and combining them as a single object 
interface projInfo {
    "projName":string,
    "teamSize":number
}

let proj :projInfo= {
    "projName":"Creatio",
    "teamSize":20
}

let mergedObject = {...empData , ...proj};
console.log(mergedObject);