//Jumping statements inside the loops 

//1. break => It will break the entire loop. 
//2. continue => It will skip the current iteration only, and it will continue from the next iteration. 

for (let i = 1; i<=10; i++){
    if(i>=5 && i<=8){
        // break;//break the loop
        continue;//skip the current iteration
    }
    console.log(i);
}