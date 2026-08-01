export function indiceParaLetra(indice) {

  if (indice === undefined || indice === null) {
    return ''
  }

  return String.fromCharCode(65 + indice)

}