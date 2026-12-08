const form=document.querySelector('form');
form.addEventListener('submit',event=>{
  event.preventDefault();
  const fields=new FormData(form);
  const message=['Olá, gostaria de solicitar uma proposta à Onplay Streaming.',...['nome','email','telefone','objectivo'].map((name,index)=>['Nome','E-mail','WhatsApp','Objectivo'][index]+': '+fields.get(name))].join('\n');
  location.href='https://wa.me/244922906651?text='+encodeURIComponent(message);
});
const notice=document.querySelector('aside');
try{notice.hidden=localStorage.getItem('onplay-aviso')==='ok'}catch{notice.hidden=false}
document.querySelector('#ok').onclick=()=>{notice.hidden=true;try{localStorage.setItem('onplay-aviso','ok')}catch{}};
// Até seis depoimentos autorizados, com nome e texto.
const testemunhos=[null,null,null,null,null,null];
for(const relato of testemunhos.filter(Boolean)){const quote=document.createElement('blockquote');quote.textContent=relato.texto+' — '+relato.nome;document.querySelector('#depoimentos').append(quote)}
/* Meta Pixel — carregar o SDK fbevents.js e inicializar após consentimento:
   fbq('init','ID_DO_PIXEL'); fbq('track','PageView');
   Google Tag — carregar gtag/js?id=ID_DA_TAG após consentimento:
   window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments)}
   gtag('js',new Date()); gtag('config','ID_DA_TAG');
*/
