class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisParaAdocao = {
      'Rex': ['RATO', 'BOLA'],
      'Mimi': ['BOLA', 'LASER'],
      'Fofo': ['BOLA', 'RATO', 'LASER'],
      'Zero': ['RATO', 'BOLA'],
      'Bola': ['CAIXA', 'NOVELO'],
      'Bebe': ['LASER', 'RATO', 'BOLA'],
      'Loco': ['SKATE', 'RATO'],
    };

    const pessoa1Array = brinquedosPessoa1.split(',').map(item => item.trim());
    const pessoa2Array = brinquedosPessoa2.split(',').map(item => item.trim());
    const animaisArray = ordemAnimais.split(',').map(item => item.trim());
    const animaisValidos = new Set(Object.keys(animaisParaAdocao));

    const validacao = this.validarEntradas(pessoa1Array, pessoa2Array, animaisValidos, animaisArray);

    if (validacao && validacao.erro) {
      return validacao;
    }

    return this.mathingAnimalTutor(pessoa1Array, pessoa2Array, animaisArray, animaisParaAdocao);
  }

  validarEntradas(brinquedos1, brinquedos2, animaisParaValidar, animais) {
    const brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);
    const brinquedosParaValidar = brinquedos1.concat(brinquedos2);

    for (const brinquedo of brinquedosParaValidar) {
      if (!brinquedosValidos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }

    for (const animal of animais) {
      if (!animaisParaValidar.has(animal)) {
        return { erro: 'Animal inválido' };
      }
    }

    if (new Set(brinquedos1).size !== brinquedos1.length) {
      return { erro: 'Brinquedo inválido' };
    }

    if (new Set(brinquedos2).size !== brinquedos2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    if (new Set(animais).size !== animais.length) {
      return { erro: 'Animal inválido' };
    }
  }

  verificarCompatibilidadeTutor(brinquedosTutor, animaisTutor, animal, brinquedosAnimal) {
    if (animaisTutor >= 3) {
      return false;
    }

    const jabuti = 'Loco';

    if (jabuti === animal && animaisTutor > 0) {
      return brinquedosAnimal.every(brinquedo => brinquedosTutor.includes(brinquedo));
    }

    if (jabuti === animal && animaisTutor === 0) {
    return false; 
    }

    const brinquedosEmOrdem = [];
    for (const brinquedo of brinquedosTutor) {
      if (brinquedosAnimal.includes(brinquedo)) {
        brinquedosEmOrdem.push(brinquedo);
      }
    }

    return (
      brinquedosEmOrdem.length === brinquedosAnimal.length &&
      brinquedosEmOrdem.every((brinquedo, index) => brinquedo === brinquedosAnimal[index])
    );
  }

  mathingAnimalTutor(brinquedosUm, brinquedosDois, animaisEscolhidos, animaisDisponiveis) {
    let animaisTutorUm = 0;
    let animaisTutorDois = 0;
    let gatosAdotadosPessoa1 = 0;
    let gatosAdotadosPessoa2 = 0;
    const gatos = new Set(['Mimi', 'Fofo', 'Zero']);
    const escolhaAnimaisFinalizado = [];

    for (const animal of animaisEscolhidos) {
      const brinquedosAnimal = animaisDisponiveis[animal];

      const tutorUmPode = this.verificarCompatibilidadeTutor(
        brinquedosUm,
        animaisTutorUm,
        animal,
        brinquedosAnimal
      );

      const tutorDoisPode = this.verificarCompatibilidadeTutor(
        brinquedosDois,
        animaisTutorDois,
        animal,
        brinquedosAnimal
      );

      if (tutorUmPode && !tutorDoisPode) {
        if (gatos.has(animal) && gatosAdotadosPessoa1 >= 1) {
          escolhaAnimaisFinalizado.push(animal + " - abrigo");
        } else {
          escolhaAnimaisFinalizado.push(animal + " - pessoa 1");
          if (gatos.has(animal)) gatosAdotadosPessoa1++;
          animaisTutorUm++;
        }
      } else if (!tutorUmPode && tutorDoisPode) {
        if (gatos.has(animal) && gatosAdotadosPessoa2 >= 1) {
          escolhaAnimaisFinalizado.push(animal + " - abrigo");
        } else {
          escolhaAnimaisFinalizado.push(animal + " - pessoa 2");
          if (gatos.has(animal)) gatosAdotadosPessoa2++;
          animaisTutorDois++;
        }
      } else {
        escolhaAnimaisFinalizado.push(animal + " - abrigo");
      }
    }

    escolhaAnimaisFinalizado.sort();
    return { lista: escolhaAnimaisFinalizado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };