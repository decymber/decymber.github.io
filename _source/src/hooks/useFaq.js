import { useState } from 'react';
export default function useFaq(){const questions=[
{question:'What is Decymber?',answer:'Decymber is the brand for our security consulting, architecture and assessment work across cloud, identity, blockchain and AI systems. This website brings together the services previously presented under Changxing Initiative.'},
{question:'What is Decymber Labs?',answer:'Decymber Labs is our research and incident-analysis initiative. It connects public sources with technical explanations and practical security questions. Public launch is being finalised; contact us to discuss the research or request access. Inclusion of an incident does not imply we independently reproduced it.'},
{question:'Can you work with our existing environment?',answer:'We start by understanding your systems, access requirements and constraints. Supported platforms, integration details and testing permissions are confirmed in the engagement scope.'},
{question:'Do you provide consulting or implementation?',answer:'We discuss assessments, architecture and implementation engagements based on your needs. Deliverables, acceptance criteria and any ongoing support are agreed before work begins.'},
{question:'What support and delivery commitments do you offer?',answer:'Support hours, response expectations, pricing and delivery dates are agreed for each engagement. Project-specific commitments are reviewed by a person.'}
];const [openFaqs,setOpenFaqs]=useState({});return {questions,openFaqs,toggleFaq:index=>setOpenFaqs(previous=>({...previous,[index]:!previous[index]}))};}
