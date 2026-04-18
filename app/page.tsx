export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 text-sm font-medium text-red-600">
          Demo website (voorbeeld voor Sanihuis)
        </div>

        <h1 className="text-4xl font-bold mb-4">
          Betrouwbare loodgieter in West-Vlaanderen — snelle service
        </h1>

        <p className="text-lg text-slate-600 mb-6">
          Voor dringende herstellingen en sanitair werk. Bel direct of vraag een offerte aan.
        </p>

        <div className="flex gap-4 mb-12">
          <a href="tel:+32498401555" className="bg-slate-900 text-white px-6 py-3 rounded-xl">
            BEL NU
          </a>

          <a href="mailto:info@sanihuis.be" className="border px-6 py-3 rounded-xl">
            VRAAG OFFERTE
          </a>
        </div>

        <h2 className="text-2xl font-bold mb-4">
          Waarom klanten voor Sanihuis kiezen
        </h2>

        <ul className="mb-12 space-y-2 text-slate-700">
          <li>✔ Snelle interventie in de regio</li>
          <li>✔ Eerlijke prijzen</li>
          <li>✔ Ervaring in sanitair</li>
          <li>✔ Betrouwbare service</li>
        </ul>

        <h2 className="text-2xl font-bold mb-4">Diensten</h2>

        <ul className="mb-12 space-y-2 text-slate-700">
          <li>• Lekken herstellen</li>
          <li>• Ontstoppingen</li>
          <li>• Installatie sanitair</li>
          <li>• Verwarming</li>
        </ul>

        <div className="mb-12 bg-slate-100 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-2">
            Dringend probleem?
          </h2>
          <p>Bel direct en we helpen zo snel mogelijk.</p>
        </div>

        <h2 className="text-2xl font-bold mb-4">Contact</h2>

        <p>📞 +32 498 40 15 55</p>
        <p>📍 West-Vlaanderen</p>

        <a
          href="tel:+32498401555"
          className="inline-block mt-4 bg-slate-900 text-white px-6 py-3 rounded-xl"
        >
          BEL NU
        </a>
      </div>
    </main>
  );
}