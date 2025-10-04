import React from 'react';
export default function MicropopLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-pink-500 rounded-lg flex items-center justify-center text-white font-bold">MP</div>
          <div>
            <h1 className="text-lg font-semibold">Micropop</h1>
            <p className="text-xs text-gray-500">Ganhe dinheiro com micro-serviços de 10–30 minutos</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <a className="text-sm hover:underline" href="#como-funciona">Como funciona</a>
          <a className="text-sm hover:underline" href="#vantagens">Vantagens</a>
          <a className="text-sm bg-indigo-600 text-white px-3 py-2 rounded-md shadow" href="#cadastro">Criar conta</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">Ofereça micro-experiências pagas e comece a faturar hoje</h2>
            <p className="mt-4 text-gray-700">No Micropop você vende sessões rápidas — consultorias de 15 minutos, reviews criativos, mini-aulas, jams musicais e tarefas sob demanda. Cobrança instantânea, matchmaking inteligente e retirada via Stripe/Payoneer.</p>

            <ul className="mt-6 grid gap-3">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-md flex items-center justify-center">✔</div>
                <div>
                  <div className="font-semibold">Baixa barreira</div>
                  <div className="text-sm text-gray-600">Crie gigs de 10–30 minutos — ideal para quem quer ganhar rápido.</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-md flex items-center justify-center">⚡</div>
                <div>
                  <div className="font-semibold">Pagamento instantâneo</div>
                  <div className="text-sm text-gray-600">Cliente paga na hora, você recebe após confirmação (escrow simples).</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a href="#cadastro" className="bg-indigo-600 text-white px-5 py-3 rounded-md font-semibold shadow">Quero Vender</a>
              <a href="#como-funciona" className="border border-indigo-600 px-5 py-3 rounded-md font-semibold">Ver Como Funciona</a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow">
            <div className="text-sm text-gray-500">Exemplos de micro-gigs</div>
            <div className="mt-4 grid gap-4">
              {[
                {title: 'Feedback de portfólio — 20min', price: 'R$25'},
                {title: 'Mini-coaching de carreira — 15min', price: 'R$40'},
                {title: 'Revisão de texto curta — 10min', price: 'R$15'},
                {title: 'Ritmo custom para sua música — 30min', price: 'R$60'}
              ].map((g,i)=> (
                <div key={i} className="flex items-center justify-between border p-3 rounded-lg">
                  <div>
                    <div className="font-medium">{g.title}</div>
                    <div className="text-xs text-gray-500">Entrega ao vivo / gravação rápida</div>
                  </div>
                  <div className="text-sm font-semibold">{g.price}</div>
                </div>
              ))}
            </div>
            <div className="mt-6 text-xs text-gray-500">Observação: preços sugeridos. Você controla valor e disponibilidade.</div>
          </div>
        </section>

        <section id="como-funciona" className="py-12">
          <h3 className="text-2xl font-bold">Como funciona</h3>
          <ol className="mt-4 space-y-4 list-decimal list-inside text-gray-700">
            <li>Crie um micro-gig com duração (10–30 min), preço e tipo (live, gravação, avaliação escrita).</li>
            <li>O sistema mostra seu serviço para clientes próximos/segmentados e realiza pagamento em escrow.</li>
            <li>Você realiza a sessão (video, áudio, chat, ou entrega de arquivo). Após confirmação, o valor é liberado menos taxa da plataforma.</li>
          </ol>
        </section>

        <section id="vantagens" className="py-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold">Taxas justas</h4>
            <p className="text-sm text-gray-600 mt-2">10% sobre cada transação + taxas de processamento (promoção de lançamento: 5%).</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold">Agendamento inteligente</h4>
            <p className="text-sm text-gray-600 mt-2">Calendário integrado e opção de pagamentos imediatos para reservas.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h4 className="font-semibold">Retirada flexível</h4>
            <p className="text-sm text-gray-600 mt-2">Saque por Stripe Connect, Payoneer, ou PIX (Brasil).</p>
          </div>
        </section>

        <section id="cadastro" className="py-12 bg-gradient-to-b from-white to-indigo-50 p-6 rounded-xl">
          <h3 className="text-2xl font-bold">Criar conta — começa grátis</h3>
          <p className="text-gray-700 mt-2">Crie seu primeiro micro-gig agora e coloque disponível em minutos.</p>

          <form className="mt-6 grid gap-3 max-w-xl">
            <input className="p-3 rounded-md border" placeholder="Nome completo" />
            <input className="p-3 rounded-md border" placeholder="Email" />
            <input className="p-3 rounded-md border" placeholder="Ex.: 'Feedback de portfólio — 20min'" />
            <div className="flex gap-3">
              <input className="p-3 rounded-md border w-1/2" placeholder="Duração (min)" />
              <input className="p-3 rounded-md border w-1/2" placeholder="Preço (R$)" />
            </div>
            <div className="flex gap-3">
              <button type="button" className="bg-indigo-600 text-white px-4 py-2 rounded-md">Criar gig</button>
              <button type="button" className="border px-4 py-2 rounded-md">Entrar com Google</button>
            </div>
          </form>

          <div className="mt-6 text-xs text-gray-500">Ao criar conta você concorda com os termos. Pagamentos processados por Stripe.</div>
        </section>

        <footer className="mt-12 py-8 text-center text-sm text-gray-500">© {new Date().getFullYear()} Micropop — marketplace de micro-experiências. Ideia entregue por seu assistente.</footer>
      </main>
    </div>
  );
}

