import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const regionsText =
    siteConfig.empresa.regioesAtendidas.length > 0
      ? `Atualmente o atendimento é realizado para: ${siteConfig.empresa.regioesAtendidas.join(
          ', '
        )}. Caso seu endereço esteja em uma localidade próxima, consulte a disponibilidade diretamente pelo WhatsApp.`
      : 'A área de cobertura é informada diretamente no atendimento pelo WhatsApp. Basta enviar o bairro ou a cidade da obra para confirmar a disponibilidade para o seu endereço.';

  const faqs = [
    {
      question: 'Como funciona o aluguel de caçambas?',
      answer:
        'Você entra em contato pelo WhatsApp, informa o endereço da obra ou reforma e o tipo de material a ser descartado. A empresa verifica a disponibilidade, informa as condições comerciais e combina a entrega e a retirada da caçamba.',
    },
    {
      question: 'Por quantos dias posso alugar uma caçamba?',
      answer:
        'O período de permanência varia conforme as regras da empresa contratada, a necessidade da sua obra e as normas municipais do local de instalação. O prazo exato e eventuais prorrogações são combinados diretamente no orçamento.',
    },
    {
      question: 'Quais materiais podem ser descartados?',
      answer:
        'Em geral, caçambas estacionárias são destinadas a resíduos de construção e demolição, como alvenaria, concreto, tijolos, pisos, azulejos, terra e restos de reforma. Resíduos químicos, hospitalares, lixo doméstico ou materiais perigosos não devem ser misturados; confirme sempre no atendimento o que é aceito.',
    },
    {
      question: 'Como solicitar um orçamento?',
      answer:
        'Basta clicar em qualquer botão de WhatsApp desta página. Você será direcionado para o atendimento com uma mensagem pronta e poderá informar o local da entrega e a sua necessidade.',
    },
    {
      question: 'Como funciona a entrega e a retirada?',
      answer:
        'Após a confirmação do pedido e das condições pelo WhatsApp, o caminhão realiza o posicionamento da caçamba no local combinado. Ao concluir o uso ou atingir o limite de capacidade, basta solicitar o recolhimento dentro do prazo acertado.',
    },
    {
      question: 'Quais regiões são atendidas?',
      answer: regionsText,
    },
  ];

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-semibold text-amber-700 mb-2">
            Perguntas frequentes
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Dúvidas comuns sobre a locação
          </h2>
        </div>

        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={faq.question} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left font-display text-base sm:text-lg font-bold text-slate-950 hover:text-amber-700 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
