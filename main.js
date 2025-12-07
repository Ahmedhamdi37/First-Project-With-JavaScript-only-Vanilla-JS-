// $$$$$$$${----Start Page----}$$$$$$$$

// Start Header Section
const header = document.createElement('header');
header.style.height = '50px';
header.style.display = 'flex';
header.style.justifyContent = 'space-between';
header.style.alignItems = 'center';
header.style.padding = '10px 20px';

// Logo
const logo = document.createElement('h1');
logo.textContent = 'Ahmed';
logo.style.color = 'green';
logo.style.margin = '0';

// Links
const nav = document.createElement('nav');
const ul = document.createElement('ul');
ul.style.listStyle = 'none';
ul.style.display = 'flex';
ul.style.gap = '12px';
ul.style.margin = '0';
ul.style.padding = '0';

function createNavItem(text, href = '#') {
  const li = document.createElement('li');
  const a = document.createElement('a');

  a.textContent = text;
  a.href = href;
  a.style.textDecoration = 'none';
  a.style.color = 'gray';
  a.style.padding = '10px';
  a.style.fontSize = '18px';

  li.appendChild(a);
  return li;
}

ul.appendChild(createNavItem('Home'));
ul.appendChild(createNavItem('About'));
ul.appendChild(createNavItem('Service'));
ul.appendChild(createNavItem('Contact'));

nav.appendChild(ul);
header.appendChild(logo);
header.appendChild(nav);

// End Header Section

// Start Content Section
const container = document.createElement('div');
container.style.height = 'calc(100vh - 125px)';
container.style.backgroundColor = '#cecece';
container.style.display = 'grid';
container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
container.style.gap = '15px';
container.style.padding = '15px';

function createProject(number) {
  const product = document.createElement('div');
  const num = document.createElement('span');
  const desc = document.createElement('span');

  num.textContent = `${number}`;
  num.style.fontSize = '22px';

  desc.textContent = 'Product';
  desc.style.color = 'gray';
  desc.style.fontSize = '10px';

  product.style.backgroundColor = '#ffffffdb';
  product.style.borderRadius = '4px';
  product.style.display = 'flex';
  product.style.flexDirection = 'column';
  product.style.alignItems = 'center';
  product.style.justifyContent = 'center';
  product.style.padding = '10px';

  product.appendChild(num);
  product.appendChild(desc);

  return product;
}

const frag = document.createDocumentFragment();
for (let i = 1; i <= 15; i++) {
  frag.appendChild(createProject(i));
}

container.appendChild(frag);
// End Content Section

// Start Footer Section
const footer = document.createElement('footer');
const content = document.createElement('span');

footer.style.height = '50px';
footer.style.backgroundColor = '#23a96e';
footer.style.color = '#ffffff';
footer.style.display = 'flex';
footer.style.alignItems = 'center';
footer.style.justifyContent = 'center';

content.textContent = 'Copyright 2025';
content.style.fontSize = '22px';

footer.appendChild(content);
// End Footer Section

document.body.appendChild(header);
document.body.appendChild(container);
document.body.appendChild(footer);

// $$$$$$$${----End Page----}$$$$$$$$
