const readline = require('readline-sync')(); //entrada de dados

function executarPrograma() {

    let matriz = [
        [0,0,0],
        [0,0,0],
        [0,0,0]
   ];

    //entrada de dados 
    console.log("Preencha a matriz 3x3: ");
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            matriz[i][j] = parseInt(readline.question('valor para[${i}][${j}]: '));
        }
    }

    //matriz
    console.log("\nmatriz: ");
    console.table(matriz);

    let opcao = 0;
    while (opcao !== 4) {

        console.log("\n --Menu de opções--");
        console.log("1 - soma elementos da linha 1");
        console.log("2 - multiplica diagonal principal");
        console.log("3 - numeros pares da matriz ");
        console.log("4 - Encerrar programa");

        opcao = parseInt(readline.question("Escolha uma opção: "));

        switch (opcao) {

            case 1:
                // soma da linha 1 (indice 0)
                let somaLinha1 = matriz[0][0] + matriz[0][1] + matriz[0][2];
                console.log('> soma da linha 1: ${somalinha1}');
                break;

            case 2:
                //multiplica diagonal
                let multDiag = matriz[0][0] * matriz[1][1] * matriz[2][2];
                console.log('>multiplicação da diagonal: ${multiDiag}');
                break;

            case 3:
                //contar pares
                let pares = 0;
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++)
                        if (matriz[i][j] % 2 == 0) pares++;
                }

                console.log('>Total de numeros pares: ${pares}');
                break;

            case 4:


                console.log("Encerrando o programa...");
                break

            default:
                console.log("opção invalida! tente novamente!");

        }


    }



}
    
