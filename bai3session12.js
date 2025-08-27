let n=2;
let count=0;
while( count < 20 )
{  let isPrime = true;
     for( let i = 2; i<= Math.sqrt(n);i++){
    if(n %i===0 ){ isPrime= false;
        break;
    } }
    if(isPrime) {
        console.log(n);
        count++;
    }
n++;}
