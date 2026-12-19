const filters=[...document.querySelectorAll('.filter')];
const projects=[...document.querySelectorAll('.project')];
const moreHeading=document.querySelector('.more-heading');
const primaryProjects=document.querySelector('#projects');
const moreProjects=document.querySelector('.more-projects');
filters.forEach(button=>button.addEventListener('click',()=>{
  const category=button.dataset.filter;
  filters.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  projects.forEach(project=>{project.hidden=category!=='all'&&!project.dataset.category.split(' ').includes(category);});
  primaryProjects.classList.toggle('filtered',category!=='all');
  moreProjects.classList.toggle('filtered',category!=='all');
  moreHeading.hidden=!moreProjects.querySelector('.project:not([hidden])');
}));
const details={
rize:{category:'FinTech · Mobile · alrajhi bank Malaysia',title:'MY alrajhi (Rize)',description:'Channel Development Engineer on a client engagement through EJADA Systems, December 2024 to January 2026. The project included a complete migration from a legacy native mobile application to React Native.',ownership:'My ownership and delivery',contributions:['Owned major features spanning onboarding, multi-factor authentication, secure transfers and payments.','Integrated PingOne, Jumio and OneSignal native SDKs.','Contributed to migration work and the delivery of banking features.','Provided on-site client support, investigated production incidents and crashes, delivered hotfixes and coordinated releases.'],area:'Digital banking · Malaysia (Rize engagement)',tech:'React Native, native SDKs, PingOne, Jumio, OneSignal'},
nera:{category:'FinTech · Mobile · EJADA Systems',title:'Nera Digital Banking',description:'Worked on a production digital banking mobile application as a Software Engineer at EJADA Systems.',ownership:'My independent feature ownership',contributions:['Owned and delivered savings pots and term deposit modules, including savings calculations.','Built cards and card operations, account management and transaction history modules.','Implemented secure banking integrations with REST APIs, using TypeScript, Redux Toolkit and TanStack Query.','Contributed to testing with Jest and React Native Testing Library and CI/CD-based feature delivery.'],area:'Production digital banking',tech:'React Native, TypeScript, Redux Toolkit, TanStack Query, REST APIs'},
anb:{category:'FinTech · Web · EJADA Systems',title:'ANB Payment Hub',description:'Implemented React and TypeScript modules for ANB Payment Hub, a confidential internal back-office payment platform. The website is not public, and application screenshots cannot be shared.',ownership:'My contributions',contributions:['Implemented payment refund modules.','Developed account operations features.','Implemented payroll management modules and supported frontend feature delivery.'],area:'Confidential internal back-office payment platform',tech:'React, TypeScript'},
clypp:{category:'Enterprise · Mobile',title:'Clypp',description:'Mobile Developer on an enterprise knowledge management application, May 2023 to October 2023. I was responsible for the unified authentication experience between web and mobile, and built a customized video player for the application.',ownership:'My independent feature ownership',contributions:['Implemented unified web-to-mobile authentication by integrating the web-issued authentication token into the mobile app.','Designed and developed a customized YouTube-style video player for Clypp’s in-app learning experience.','Built reusable React Native components and integrated REST APIs.','Used Redux Toolkit for state management and participated in CI/CD-based application delivery.'],area:'Enterprise knowledge management · Germany',tech:'React Native, TypeScript, Redux Toolkit, REST APIs, CI/CD'},
share:{category:'Digital publishing · Web',title:'Sharemagazines',description:'Full Stack Developer, June 2023 to August 2024. Developed eBook conversion tooling and collaborated on the customer-facing portal as it transitioned to a modern, readable browser experience.',ownership:'My ownership and contributions',contributions:['Developed parsers and conversion scripts to process eBooks and transform their contents into readable web content.','Implemented responsive magazine and article presentation features.','Developed interfaces with React, TypeScript and JavaScript.','Worked within a full-stack application environment using Node.js, Express.js and MongoDB.'],area:'Digital publishing · Germany',tech:'React, TypeScript, JavaScript, Node.js, Express, MongoDB'},
keep:{category:'E-commerce · Mobile & web',title:'Keepoala',description:'Remote Software Developer, May 2023 to November 2024. Contributed to several project-based e-commerce applications across web, mobile and backend development.',ownership:'My contributions',contributions:['Built and maintained application functionality with React, React Native, Next.js and TypeScript.','Worked with Redux Toolkit and TanStack Query for application data and state.','Contributed to Node.js, Express.js, MongoDB, REST APIs and third-party integrations.','Worked as part of a team on testing and CI/CD.'],area:'E-commerce · Germany · Remote',tech:'React, React Native, Next.js, TypeScript, Node.js, Express, MongoDB'}
};
details.sky={category:'Aviation · Mobile · Beta',title:'SkyNotes',description:'SkyNotes is a mobile flight-training product for recording and reviewing lessons with cockpit audio and location-based notes. Developed the mobile app for SkyNotes; the product is currently in beta rather than publicly available on app stores.',ownership:'My role',contributions:['Developed the mobile application for SkyNotes.','The mobile application is currently beta-only; the public product website is available for more information.'],area:'Mobile application · Flight training',tech:'Mobile application development'};
const productAssets={
clypp:{links:[['Official website','https://www.getclypp.com/'],['App Store','https://apps.apple.com/eg/app/clypp/id6445965108'],['Google Play','https://play.google.com/store/apps/details?id=com.clypp.app&hl=en']],gallery:[['clypp-ios-1.webp','Documentation library','App Store'],['clypp-ios-2.webp','Video guides and offline access','App Store'],['clypp-ios-3.webp','Multilingual knowledge sharing','App Store'],['clypp-google-1.jpg','Documentation library','Google Play'],['clypp-google-2.jpg','Video guides and offline access','Google Play'],['clypp-google-3.jpg','Multilingual knowledge sharing','Google Play'],['clypp-google-4.jpg','Content playlists','Google Play']]},
keep:{links:[['Company website','https://keepoala.com/']],gallery:[['keepoala.svg','Official company logo','Company website']]},
rize:{links:[['Official website','https://www.alrajhibank.com.my/MY-alrajhi/'],['App Store','https://apps.apple.com/my/app/my-alrajhi/id1587293861'],['Google Play','https://play.google.com/store/apps/details?id=my.com.alrajhibank.wick']],gallery:[['rajhi-ios-1.webp','Welcome screen','App Store'],['rajhi-ios-2.webp','Balances and transfers','App Store'],['rajhi-ios-3.webp','Term deposit details','App Store'],['rajhi-google-1.webp','Welcome screen','Google Play'],['rajhi-google-2.webp','Balances and transfers','Google Play']]},
nera:{links:[['Official website','https://www.nera.sa/'],['App Store','https://apps.apple.com/sa/app/nera-app/id6575368341'],['Google Play','https://play.google.com/store/apps/details?id=com.neraapp.ksa']],gallery:[['nera-ios-2.webp','Financial management','App Store'],['nera-ios-3.webp','Card benefits','App Store'],['nera-ios-4.webp','App preview','App Store'],['nera-google-2.png','Financial management','Google Play'],['nera-google-3.png','App preview','Google Play']]},
share:{links:[['Official website','https://sharemagazines.de/com/']],gallery:[['sharemagazines.webp','Official magazine and article browsing product image','Official website']]},
sky:{links:[['Official website','https://skynotes.com/']],gallery:[['skynotes.png','SkyNotes mobile product image','Official website']]}
};
const dialog=document.getElementById('project-dialog');
let lastTrigger;
document.querySelectorAll('.project-link').forEach(button=>button.addEventListener('click',()=>{
  const item=details[button.dataset.project];
  if(!item)return;
  lastTrigger=button;
  for(const key of ['category','title','description','area','tech'])document.getElementById('dialog-'+key).textContent=item[key];
  document.getElementById('dialog-ownership-label').textContent=item.ownership;
  const list=document.getElementById('dialog-contributions');
  list.replaceChildren(...item.contributions.map(value=>{const li=document.createElement('li');li.textContent=value;return li;}));
  const assets=productAssets[button.dataset.project];
  const links=document.getElementById('dialog-links');
  const gallery=document.getElementById('dialog-gallery');
  links.replaceChildren(); gallery.replaceChildren();
  links.hidden=!assets?.links?.length; gallery.hidden=!assets?.gallery?.length;
  if(assets){
    for(const [label,url] of assets.links){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;links.append(a);}
    const heading=document.createElement('h3');heading.textContent='Public product images';gallery.append(heading);
    const strip=document.createElement('div');strip.className='gallery-strip';
    for(const [file,label,source] of assets.gallery){
      const figure=document.createElement('figure');const img=document.createElement('img');img.src='assets/projects/'+file;img.alt=label+' — '+source;img.loading='lazy';
      const a=document.createElement('a');a.href=img.src;a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label','View full-size '+label);a.append(img);
      const caption=document.createElement('figcaption');caption.textContent=source+' · '+label;figure.append(a,caption);strip.append(figure);
    }
    gallery.append(strip);
  }
  document.getElementById('dialog-note').textContent=button.dataset.project==='anb'?'Confidential internal back-office website. No screenshots or product demo are available to share.':button.dataset.project==='keep'?'The linked company website currently displays a farewell notice. The logo is from the official website, not an application screenshot.':assets?'Public images are from the linked official sources and may show later versions of the product. They illustrate the product, not sole ownership of every feature.':'The project visual is a conceptual illustration, not an original application screenshot.';
  dialog.showModal();
}));
document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>lastTrigger?.focus());
const menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
