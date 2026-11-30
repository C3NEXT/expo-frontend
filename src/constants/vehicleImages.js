
const vehicleImages = [
      {
    marca: 'audi',
    modelo: 'rs q8',
    imagem: require('../../assets/veiculos/audi-rs8.png')
  },
  {
    marca: 'bmw',
    modelo: 'x1',
    imagem: require('../../assets/veiculos/bmw-x1.png')
  },
  {
    marca: 'bmw',
    modelo: '320i',
    imagem: require('../../assets/veiculos/bmw-320i.png')
  },
  {
    marca: 'chevrolet',
    modelo: 'onix plus',
    imagem: require('../../assets/veiculos/chevrolet-onix-plus.png')
  },
  {
    marca: 'lamborghini',
    modelo: 'aventador',
    imagem: require('../../assets/veiculos/lamborghini-aventador.png')
  },
  {
    marca: 'lamborghini',
    modelo: 'urus',
    imagem: require('../../assets/veiculos/lamborghini-urus.png')
  },
  {
    marca: 'porsche',
    modelo: 'cayenne',
    imagem: require('../../assets/veiculos/porsche-cayenne.png')
  },
  {
    marca: 'toyota',
    modelo: 'corolla',
    imagem: require('../../assets/veiculos/toyota-corolla.png')
  }
];

function normalize(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

export function getVehicleImage(vehicle) {
  const marca = normalize(vehicle?.marca);
  const modelo = normalize(vehicle?.modelo);

  const result = vehicleImages.find(
    item =>
      marca === item.marca &&
      modelo.includes(item.modelo)
  );

  return result?.imagem ?? null;
}
