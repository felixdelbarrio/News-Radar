import {$} from '../core/dom.js';
import {call} from '../core/api.js';
import {t,language} from '../core/language.js';
import {ADMIN_PAGE_SIZE,filterRecords,recordOptions,recordPage} from '../../shared/record-filters.js';
import {createRecordFilters} from './record-filters.js';
export function createTaxonomy(){
  let items=[],signature='';
  const filters=createRecordFilters('taxonomy',[['palanca',"Bloque funcional"]],render,{placeholder:"Bloque funcional, funcionalidad / sub operativa o término"});
  function render(){
    const query=filters.query(),page=recordPage(filterRecords(items,query,['palanca'],['palanca','subpalanca','terminos','segmentos','descripcion']),query,ADMIN_PAGE_SIZE);
    const body=$('taxonomy-body'),fragment=document.createDocumentFragment();
    function cell(tr,value,original=false){
      const td=tr.insertCell();
      if(original)td.setAttribute('data-original','');
      td.textContent=String(value??'');
      return td;
    }
    for(const row of page.items){
      const tr=document.createElement('tr');
      cell(tr,row.palanca,true);
      const strong=document.createElement('strong');
      strong.setAttribute('data-original','');
      strong.textContent=String(row.subpalanca??'');
      tr.insertCell().append(strong);
      cell(tr,row.segmentos.join(' · '));
      cell(tr,row.noticias);
      cell(tr,row.terminos.join(' · '),true);
      const description=cell(tr,'',true);
      if(row.descripcion){
        const details=document.createElement('details'),summary=document.createElement('summary');
        summary.textContent=t('Descripción');
        details.append(summary,document.createTextNode(String(row.descripcion)));
        description.append(details);
      }
      cell(tr,row.origen==='local'?t('Clasificación local'):row.origen==='tf-idf'?'TF-IDF':t('Catálogo maestro (Drive)'));
      fragment.append(tr);
    }
    if(!page.items.length){
      const tr=document.createElement('tr');
      cell(tr,t('Sin catálogo global de funcionalidades disponible. Ejecuta el job para generarlo.')).colSpan=7;
      fragment.append(tr);
    }
    body.replaceChildren(fragment);
    filters.page(page);$('taxonomy-count').textContent=t('{blocks} bloques funcionales · {functions} funcionalidades / sub operativas',{blocks:new Set(items.map(row=>row.palanca)).size,functions:items.filter(row=>row.subpalanca).length});
  }
  return {async open(){const data=await call('getTaxonomyStatus');
    const next=JSON.stringify([data.items,data.pageSize,data.taxonomyTranslations,language]);
    if(next!==signature){signature=next;items=data.items.filter(row=>row.subpalanca);filters.options(recordOptions(items,['palanca']));render();}
  }};
}
