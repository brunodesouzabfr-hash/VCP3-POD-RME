// Categories describe reports, not fault diagnoses or approved work plans.
export const serviceCategories=["Inspeção","Limpeza","Lubrificação","Ajuste / calibração","Troca de peça","Preventiva","Corretiva","Comissionamento / setup","Outro"] as const;
export const errorCategories=["Atolamento / transporte","Alarme / IHM","Qualidade do produto","Ruído / vibração","Vazamento","Temperatura / ventilação","Pressão / vácuo","Sensor / detecção","Energia / comunicação","Proteção / segurança","Outro / não identificado"] as const;
export const risks=["Risco ou dúvida","Nenhum risco relatado"] as const;
export const outcomes=["Pendente de investigação","Correção relatada — validação pendente","Escalonado — revisão pendente"] as const;
export type Audit = {kind:"error"|"service";category:string;risk:typeof risks[number];outcome:typeof outcomes[number];candidate:string};
export function auditTitle(a?:Audit){return a?.kind==="service"?"Serviço":a?.kind==="error"?"Erro simples":undefined}
export const candidateId=(s:string)=>/^POD-C\d{3}$/.test(s);
