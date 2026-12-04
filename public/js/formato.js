export const etiquetas = { '+': '+', '-': '−', '*': '×', '/': '÷' };

export const formatear = (op) =>
  `${op.numero1} ${etiquetas[op.operador]} ${op.numero2} = ${op.resultado}`;
