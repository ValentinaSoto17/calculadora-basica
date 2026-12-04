export const etiquetas = { '+': '+', '-': '−', '*': '×', '/': '÷' };// relaciona los simbolos que usa el programa

export const formatear = (op) => // recibe la operacion y arma el texto con los numeros correspondientes
  `${op.numero1} ${etiquetas[op.operador]} ${op.numero2} = ${op.resultado}`;
