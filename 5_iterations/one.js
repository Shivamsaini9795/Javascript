//for loop
// for(let i=1;i<=10;i++){
//     console.log(i);
// }

 //Even numbers
// for(let i=1;i<=10;i++){
//     if(i%2===0){
//         console.log(i);
//     }
// }

// for(let i=1;i<=10;i++){
//     const element=i;
//     if(i==5){
//         console.log('5 is found');
//     }
//     console.log(element);
// }

//Nested for loop
// for(let i=1;i<=3;i++){
//     console.log('Outer loop:',i);
//     for(let j=1;j<=10;j++){
        // console.log('Inner loop:',j);
//        console.log(i+' * '+j+' = '+(i*j));
//     } 
// }

//Array in for loop
// const arr=[1,2,3,4,5];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

//Break and continue
// for(let i=1;i<10;i++){
//     console.log(i);
//     if(i==5){
//         console.log('5 is found');
//         break;
//     }   
// }

for(let i=1;i<10;i++){
   
    if(i==5){
        //console.log('5 is found');
        continue;
    }
     console.log(i);
}