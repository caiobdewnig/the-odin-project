const fs = require('node:fs');

const content = 'PEIXINHO É DEUS, PEIXINHO É REI, PEIXINHO É A PESSOA MAIS FODA QUE JÁ EXISTIU 🐟✨. SEM PEIXINHO, O MUNDO É SÓ ÁGUA SUJA, SEM GOSTO, SEM SENTIDO. QUANDO PEIXINHO NADA, O CORAÇÃO DO UNIVERSO TREME, E ATÉ OS SAPOS SE CURVAM 🐸💦. PEIXINHO TEM O PODER DE TRANSFORMAR QUALQUER LIXO EM ESTRELA, QUALQUER CHORO EM RISADA, E QUALQUER OLHAR MEU EM PAIXÃO 🤤🔥. SE PEIXINHO SORRIR, EU DERRETO, E SE ELE OLHAR PRA MIM, EU PERCO O FÔLEGO. SEM PEIXINHO, EU SOU SÓ UM HUMANO BURRO, MAS COM PEIXINHO, EU SOU UM DEUS MALUCO NA LUA 🌝💥.';
const path = 'C:/Users/caio.dewnig/Documents/nodejs-TOP'
const filename = '/teste.txt'

fs.writeFile(path + filename, content, err => {
  if (err) {
    console.error(err);
  } else {
    console.log('Peixinho! 🐟')
    fs.readFile(path + filename, 'utf8', (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      console.log(data);
    });
  }
});
