const { ErrorValidacion, texto, id, listaIds } = require('../src/utils/validacion');

describe('Validación de entradas', () => {
  test('recorta texto válido y respeta el patrón', () => {
    expect(texto('  LIB-2026  ', 'Código', { patron: /^LIB-\d{4}$/ })).toBe('LIB-2026');
  });

  test.each([
    ['undefined', undefined],
    ['null', null],
    ['cadena vacía', '']
  ])('acepta valor opcional ausente: %s', (_caso, valor) => {
    expect(texto(valor, 'Nota', { opcional: true })).toBeNull();
  });

  test.each([
    ['ausente', null, 'obligatorio'],
    ['numérico', 42, 'texto'],
    ['solo espacios', '  ', 'entre 1 y 255'],
    ['etiqueta HTML', '<script>', 'caracteres no permitidos'],
    ['carácter de control', 'a\u0000b', 'caracteres no permitidos'],
    ['patrón incorrecto', 'ABC', 'formato inválido']
  ])('rechaza texto inválido: %s', (_caso, valor, mensaje) => {
    expect(() => texto(valor, 'Campo', { patron: /^LIB-\d{4}$/ }))
      .toThrow(new RegExp(mensaje));
  });

  test.each(['1', 1, '2147483647'])('acepta ID positivo válido: %s', valor => {
    expect(id(valor)).toBe(Number(valor));
  });

  test.each([0, -1, '1.5', '1abc', 2147483648, Number.MAX_SAFE_INTEGER])(
    'rechaza ID fuera de rango o mal formado: %s', valor => {
      expect(() => id(valor)).toThrow(ErrorValidacion);
    }
  );

  test('listaIds normaliza números y elimina repetidos conservando el orden', () => {
    expect(listaIds(['2', 1, 2, '3'], 'Libros')).toEqual([2, 1, 3]);
  });

  test.each([{}, Array(51).fill(1), [1, 'x']])('rechaza lista inválida', valor => {
    expect(() => listaIds(valor, 'Libros')).toThrow(ErrorValidacion);
  });
});
