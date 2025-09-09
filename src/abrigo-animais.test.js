import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  
    test('Loco com companhia e pessoa tem brinquedos', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,BOLA,SKATE', 'BOLA,LASER', 'Rex,Loco');
      
      expect(resultado.lista).toContain('Rex - pessoa 1');
      expect(resultado.lista).toContain('Loco - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
    });

    test('Loco com companhia mas pessoa não tem todos os brinquedos', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,BOLA,LASER', 'SKATE', 'Rex,Loco');
      
      expect(resultado.lista).toContain('Rex - pessoa 1');
      expect(resultado.lista).toContain('Loco - abrigo');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
    });
  

  
    test('Pessoa deve parar de adotar após 3 animais', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'LASER,RATO,BOLA,CAIXA,NOVELO', 'NOVELO', 'Rex,Bola,Bebe,Mimi');
      
      expect(resultado.lista).toContain('Rex - pessoa 1');
      expect(resultado.lista).toContain('Bola - pessoa 1');
      expect(resultado.lista).toContain('Bebe - pessoa 1');
      expect(resultado.lista).toContain('Mimi - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
    });
  

  
    test('Pessoa deve poder adotar apenas 1 gato', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'BOLA,LASER,RATO', 'NOVELO', 'Mimi,Zero');
      
      expect(resultado.lista).toContain('Mimi - pessoa 1');
      expect(resultado.lista).toContain('Zero - abrigo');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
    });
  

  
    test('Deve rejeitar brinquedo inválido da pessoa 1', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,INVALID', 'BOLA,LASER', 'Rex');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
    });

    test('Deve rejeitar brinquedo inválido da pessoa 2', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,BOLA', 'LASER,WRONG', 'Rex');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
    });

    test('Deve rejeitar brinquedo duplicado da pessoa 1', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,RATO', 'BOLA,LASER', 'Rex');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
    });

    test('Deve rejeitar brinquedo duplicado da pessoa 2', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,BOLA', 'LASER,LASER', 'Rex');
      expect(resultado.erro).toBe('Brinquedo inválido');
      expect(resultado.lista).toBeFalsy();
    });

    test('Deve rejeitar animal duplicado', () => {
      const resultado = new AbrigoAnimais().encontraPessoas(
        'RATO,BOLA', 'LASER,NOVELO', 'Rex,Rex');
      expect(resultado.erro).toBe('Animal inválido');
      expect(resultado.lista).toBeFalsy();
    });
  });
;
