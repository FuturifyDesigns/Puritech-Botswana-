import { accessoriesProducts } from './accessories-products.js';

export function mergeCatalogue(products) {
  const existingIds = new Set(products.map(product => product.id));
  return [...products, ...accessoriesProducts.filter(product => !existingIds.has(product.id))];
}

const removedCategories = new Set([
  'air coolers',
  'batteries solar products',
  'combos',
  'borehole pumps',
  'coffee machines',
  'hydrogen rich water cups',
  'marketing products',
  'plastic tanks',
  'solar inverters solar products',
  'solar panels',
  'uf ultrafiltration systems',
]);

const removedProductIds = new Set([
  '1c2aedf3-5d8e-4201-b575-38c1688f1800',
  '21f3f986-859a-44d3-9a57-b7e3a419205d',
  '2df860ca-a7ba-4cf3-ab9b-227c93f2b422',
  'e22b7958-c316-43cd-86ec-1137dac68388',
  'f24a159d-e579-4241-a33a-9af413911ca8',
  'f6aeba87-ba36-46a3-906b-0b9ec2b4d114',
  'd398255e-2047-4adb-8bb1-cc41a7eb1afb',
  '07a8d96b-5e92-4334-9831-da7cb35ad34a',
  'e2da20cd-fad2-4f18-aa56-57a6a1bc82ca',
  'c94ea09a-2ca0-4f6b-b3d4-b4eeab58d5e5',
  '37f9448e-b6df-4498-8b24-33bd88e70f0f',
  'e23d323d-60ff-4d2f-93ea-09fcf3ef42ab',
  '1e9f6b68-86f3-4ab2-b943-d894bbd62814',
  'd69bd1bf-565e-4a8b-9f0e-6ad38e3f9b2b',
  'fd38d6a3-3ab2-4cce-af58-acda1312bf65',
  '184a67ba-7963-49c5-8814-b112fe779384',
  '39e06243-dfc6-4e3a-9f5e-7aabd82ecb37',
  '21511918-f5c8-4bd9-b0a4-0110e59b45c2',
  'ca5fc57b-92d7-476e-a648-33eed0132bbb',
  'f629c154-34d2-4696-8f5a-56afaacc1182',
  '2b2d3cdd-27f2-4e2d-8593-6ade9b0f2ab3',
  '9a613955-89f7-48be-84f8-9941bebcd736',
  '2d4ae492-86e0-4bed-a40a-f4bfdaf2c744',
  '94d81f72-004f-4929-a5a8-65bf3156a255',
  'caca5489-6709-425f-a312-514ffd2330f2',
  '11469c85-3520-4e32-9b5b-46359357383f',
  '554e8b50-b198-41c8-af5d-83b8f43440ca',
  '30f2adc1-9301-4303-b994-0705530006d3',
  '561ba2f0-d99e-4588-864a-1be0190c26d7',
  '3c230225-cc73-4b43-81cd-717c1153478b',
  '86d2becf-8873-4161-a2ae-03331e0ce2b5',
  '88c6cd38-7f3b-4662-8d30-3cc6c3aaab49',
  '2ba611c5-5f36-43c0-b09f-1b1a4e89f9a2',
  '4dde9816-9b22-4bd2-b1b1-1ae8b658572b',
  '5ea3ee9d-a65a-4db7-968c-632e5af668c1',
  '8fac2ea9-9913-4139-bd8e-293edb232835',
  '4fe0efa3-c028-4207-9415-0d0302c80609',
  'b9c1818d-ac6d-40e6-a5f1-669e59935926',
  'cf7fef61-009a-4c26-8d76-4821fdc1c933',
]);

const outOfStockProductIds = new Set([
  '116fb8eb-82c6-4298-a036-f0ed6091be06',
  'e2ce89d4-0aa9-44ed-8bbb-6b4a08bbaf9c',
  '7d172c4e-8753-4171-a43c-5ed03463335e',
  '012657e5-8e49-40fa-9d47-5f507117a6d0',
  '65d70eda-b101-4455-b32c-fca262fec05d',
  '4dc06131-28ae-4cf7-b828-f36174661162',
  '43669f7c-cf90-4e9b-a1d0-31b0f5595fb1',
  '6fc50f0a-96cf-4800-bcfa-d919aeea90f2',
  '572f0227-5d93-42ea-b319-b43a843d760a',
  '08ce8dc1-1aba-43bd-8f16-52979a8e91f3',
  '1c071778-bb14-4c25-b84d-25526c42ad4f',
  '691a7a57-5b4e-4318-961d-4ed8fcceafc1',
  '10273200-ff03-4d7c-9da9-57183df6da4c',
]);

export function isPublicProduct(product) {
  const category = String(product.category ?? '').trim().toLowerCase();
  return product.active !== false
    && !removedCategories.has(category)
    && !removedProductIds.has(product.id)
    && !(category === 'filter softener valves' && /manual|manuel/i.test(product.name ?? ''))
    && !/\b(?:hydrometers?|hydrogen[ -]+rich[ -]+water[ -]+cups?)\b/i.test(product.name ?? '');
}

export function catalogueProduct(product) {
  return {
    ...product,
    category: String(product.category ?? '').trim().toLowerCase() === 'uncategorized' ? 'Ultra Violet Lights' : product.category,
    outOfStock: outOfStockProductIds.has(product.id),
  };
}
