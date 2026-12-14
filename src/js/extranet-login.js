'use strict';
const $ = id => document.getElementById(id);
let signup = false;
function notify(message){$('notice').textContent=message;$('notice').hidden=false;}
function setMode(create){
 signup=create;
 for(const [id,active] of [['login-tab',!create],['signup-tab',create]]){ $(id).classList.toggle('active',active);$(id).setAttribute('aria-pressed',String(active)); }
 $('name-field').hidden=!create;$('name').disabled=!create;$('name').required=create;
 $('forgot').hidden=create;$('remember-field').hidden=create;
 $('form-title').textContent=create?'Crie sua conta':'Acesso à sua conta';
 $('form-subtitle').textContent=create?'Preencha os campos para participar da comunidade.':'Informe suas credenciais comunitárias para continuar.';
 $('submit-button').textContent=create?'Criar conta':'Entrar na Extranet →';
 $('password').autocomplete=create?'new-password':'current-password';
 $('password').value='';$('notice').hidden=true;$('demo-link').hidden=true;
}
$('login-tab').addEventListener('click',()=>setMode(false));
$('signup-tab').addEventListener('click',()=>setMode(true));
$('toggle-password').addEventListener('click',()=>{
 const show=$('password').type==='password';$('password').type=show?'text':'password';
 $('toggle-password').setAttribute('aria-label',show?'Ocultar senha':'Mostrar senha');
 $('toggle-password').setAttribute('aria-pressed',String(show));
 $('toggle-password').firstElementChild.className=show?'bi bi-eye-slash':'bi bi-eye';
});
$('access-form').addEventListener('submit',event=>{
 event.preventDefault();$('password').value='';
 notify('Protótipo: nenhum dado foi enviado ou armazenado. A autenticação e o cadastro precisam de um backend.');
 $('demo-link').hidden=false;
});
$('forgot').addEventListener('click',()=>notify('A recuperação de senha estará disponível após a integração com o servidor.'));
document.querySelectorAll('[data-provider]').forEach(button=>button.addEventListener('click',()=>notify('A integração oficial com '+button.dataset.provider+' ainda não está configurada.')));
document.querySelectorAll('[data-info]').forEach(button=>button.addEventListener('click',()=>notify(button.dataset.info+': conteúdo a ser disponibilizado pela ONG.')));
