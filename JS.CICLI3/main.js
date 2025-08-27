// Selfwork cicli 3
let sceltadrink ;

do {
sceltadrink = Number(prompt('Seleziona bevanda tra: \n 1. acqua \n 2. coca cola \n 3. birra'))

switch(sceltadrink){
case 1:
    console.log('è stata scelta ACQUA');
    break;

    case 2:
    console.log('è stata scelta COCA COLA');
    break;

    case 3:
    console.log('è stata scelta BIRRA');
    break;
    
    default:
        console.log('La scelta non è valida, prego re-inserire!')



}

} while(sceltadrink < 1 || sceltadrink > 3);










































