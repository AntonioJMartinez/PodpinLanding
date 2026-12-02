// Ask Podpin feature pages (en, es, de, fr).
// Facts verified on 2 Dec 2026 against the App Store release notes for 1.3.5 (7 Oct 2026) and the app source:
// answers use the AI mode the listener selected (on-device or optional cloud); with no model available Podpin shows matching
// search results instead; "Ask This Episode" scopes a question to one episode; asking across all pins and insights is Premium.
// The es/de/fr copy has not had native review yet.
const appStore = { label: 'Podpin on the App Store — version 1.3.5 release notes', url: 'https://apps.apple.com/us/app/ai-podcast-player-podpin/id6760191862' };
const updated = '2026-12-02';
const published = '2026-12-02';

export default [
  {
    slug: 'ask-podpin', locale: 'en', group: 'features', published, updated,
    title: 'Ask Podpin: Ask Questions About Podcasts You Saved | Podpin',
    heading: 'Ask Podpin: ask questions about the podcasts you have saved',
    description: 'Ask Podpin answers questions from your saved episodes, transcripts, pins and notes, with timestamped links back to the moment in the audio.',
    intro: 'You remember that a guest explained something useful, but not which episode it was in. Ask Podpin lets you ask the question in your own words and answers from what you have already saved, with a link to the exact moment so you can listen and check.',
    question: 'Can an app answer questions about podcasts I listened to?',
    answer: 'Yes. Podpin can answer questions about podcasts you have listened to. Ask Podpin, added in version 1.3.5, searches your saved episodes, transcripts, pins and notes, writes a short answer and links each point to a timestamp in the episode. It answers from your own library, not from the whole web.',
    image: 'episode-detail', imageAlt: 'Podpin episode screen with transcript and AI tools',
    sections: [
      { heading: 'What is Ask Podpin?', paragraphs: ['Ask Podpin is a question box for your podcast library. Instead of scrolling through episodes or guessing a search term, you ask something like “What did the guest say about pricing experiments?” and Podpin looks for evidence in your saved episodes, transcripts, pins and notes.', 'The answer comes with timestamped links back to the source. Open a link and Podpin takes you to that point in the episode, so you can hear the passage in context before you quote it or act on it. It arrived in Podpin 1.3.5, released on the App Store on 7 October 2026.'] },
      { heading: 'What can I ask?', paragraphs: ['Ask about ideas, people, examples and advice you have heard. Ask Podpin works best with specific questions about episodes you have saved or transcribed.'], bullets: ['“Which episode explained how to run a customer interview?”', '“What were the three reasons the guest gave for leaving their job?”', '“Summarize what my pins say about sleep.”', '“Where did someone mention the book about habits?”'], after: ['You can ask across all your saved podcast knowledge, or open an episode and use Ask This Episode to keep the question to that one conversation. To look for an exact phrase instead, [search the transcript](@search-podcast-transcripts).'] },
      { heading: 'Where do the answers come from?', paragraphs: ['Only from what is already in your Podpin library: saved episodes and their transcripts, your pins, your notes, and the insights Podpin generated for those episodes. Ask Podpin does not search the web or podcasts you have not added, and it cannot answer about an episode that has no transcript yet.', 'Every answer points to the passages it used. If the links do not support a statement, trust the audio, not the summary. Generated answers can miss nuance or combine two speakers’ views, so check names, numbers and quotations before you rely on them.'] },
      { heading: 'Does Ask Podpin run on my device?', paragraphs: ['Ask Podpin uses the AI mode you choose in Podpin. In on-device mode the answer is written on your iPhone, iPad or Mac; the optional cloud mode sends the question and the relevant evidence for processing. Transcription itself always runs on your device. If no AI model is available, Podpin still shows the matching passages from your library as search results.', 'The [private AI podcast player page](@private-ai-podcast-player) explains what runs where, and the [privacy overview](@privacy) covers sync and App Store disclosures.'] },
      { heading: 'Is Ask Podpin free?', paragraphs: ['Podpin is free to download. Asking across all your saved pins and insights is part of Podpin Premium, together with transcripts, AI summaries, pins and sync. Premium costs US$5.99 a month or US$24.99 a year on the US App Store (checked 26 November 2026); see [pricing](@pricing) for other countries.'] },
      { heading: 'How is this different from chatting with a podcast in other apps?', paragraphs: ['Some podcast apps let you chat with an episode. Ask Podpin is built around your own library: it answers from what you saved and annotated, links to timestamps, and follows the AI mode you selected. Snipd, for example, offers chat with episodes on its Premium plan; the [Podpin vs Snipd comparison](@compare/snipd-alternative) sets out the other differences.'] },
    ],
    faq: [
      { q: 'Can AI answer questions about a podcast episode?', a: 'Yes, if the app has the episode’s transcript. In Podpin, Ask Podpin answers from your saved episodes, transcripts, pins and notes and links each answer to the moment in the audio.' },
      { q: 'Does Ask Podpin know about podcasts I have not saved?', a: 'No. It only uses what is in your Podpin library. Add the episode and let Podpin transcribe it first.' },
      { q: 'Can I use Ask Podpin with Siri or Shortcuts?', a: 'Version 1.3.5 lets you find and open your podcast knowledge through Spotlight, Siri, Shortcuts and system controls. What each shortcut does depends on your device and iOS version.' },
      { q: 'Which devices support Ask Podpin?', a: 'Podpin runs on iPhone and iPad with iOS or iPadOS 26 or later and on Macs with Apple M1 or later and macOS 26. On-device AI also depends on model availability; see [compatibility](@compatibility).' },
    ],
    related: ['ai-podcast-player', 'search-podcast-transcripts', 'podcast-app-with-notes', 'pricing'], sources: [appStore],
  },
  {
    slug: 'ask-podpin', locale: 'es', group: 'features', published, updated,
    title: 'Ask Podpin: haz preguntas sobre tus podcasts guardados | Podpin',
    heading: 'Ask Podpin: pregunta sobre los podcasts que has guardado',
    description: 'Ask Podpin responde con lo que has guardado: episodios, transcripciones, pins y notas, con enlaces al minuto exacto del audio.',
    intro: 'Recuerdas que alguien explicó algo útil, pero no en qué episodio. Con Ask Podpin escribes la pregunta con tus palabras y Podpin responde a partir de lo que ya has guardado, con un enlace al momento exacto para que lo escuches y lo compruebes.',
    answer: 'Sí. Podpin puede responder preguntas sobre los podcasts que has escuchado. Ask Podpin, disponible desde la versión 1.3.5, busca en tus episodios guardados, transcripciones, pins y notas, redacta una respuesta breve y enlaza cada punto con un minuto del episodio. Responde con tu biblioteca, no con toda la web.',
    image: 'episode-detail', imageAlt: 'Pantalla de episodio de Podpin con transcripción y herramientas de IA',
    sections: [
      { heading: '¿Qué es Ask Podpin?', paragraphs: ['Es un cuadro de preguntas para tu biblioteca de podcasts. En lugar de recorrer episodios o adivinar una palabra de búsqueda, preguntas algo como «¿Qué dijo el invitado sobre los experimentos de precios?» y Podpin busca pruebas en lo que has guardado.', 'La respuesta incluye enlaces con marca de tiempo. Al abrir uno, Podpin te lleva a ese punto del episodio para que escuches el pasaje en contexto antes de citarlo. Llegó con Podpin 1.3.5, publicado en el App Store el 7 de octubre de 2026.'] },
      { heading: '¿Qué puedo preguntar?', paragraphs: ['Ideas, personas, ejemplos y consejos que hayas escuchado. Funciona mejor con preguntas concretas sobre episodios guardados o transcritos.'], bullets: ['«¿Qué episodio explicaba cómo hacer una entrevista a clientes?»', '«¿Qué tres razones dio la invitada para cambiar de trabajo?»', '«Resume lo que dicen mis pins sobre el sueño.»'], after: ['Puedes preguntar sobre todo tu conocimiento guardado o abrir un episodio y usar Ask This Episode para limitar la pregunta a esa conversación. Para encontrar una cita exacta, lee [cómo encontrar una cita en un podcast](@guides/find-a-podcast-quote).'] },
      { heading: '¿De dónde salen las respuestas?', paragraphs: ['Solo de tu biblioteca de Podpin: episodios guardados y sus transcripciones, tus pins, tus notas y las ideas clave generadas para esos episodios. No busca en la web ni en podcasts que no hayas añadido.', 'Cada respuesta señala los pasajes que ha usado. Si un enlace no respalda una afirmación, fíate del audio. Comprueba nombres, cifras y citas antes de usarlos.'] },
      { heading: '¿Funciona en mi dispositivo?', paragraphs: ['Ask Podpin usa el modo de IA que elijas. En el modo en el dispositivo, la respuesta se genera en tu iPhone, iPad o Mac; el modo en la nube, opcional, envía la pregunta y los fragmentos relevantes para procesarlos. La transcripción siempre se hace en el dispositivo. Si no hay ningún modelo disponible, Podpin muestra igualmente los pasajes coincidentes como resultados de búsqueda. Más detalles en [IA privada](@private-ai-podcast-player).'] },
      { heading: '¿Es gratis?', paragraphs: ['Podpin se descarga gratis. Preguntar sobre todos tus pins e ideas guardados forma parte de Podpin Premium, junto con las transcripciones, los resúmenes con IA, los pins y la sincronización. En España cuesta 4,99 € al mes o 19,99 € al año en el App Store (consultado el 26 de noviembre de 2026); consulta los [precios](@pricing), en inglés.'] },
    ],
    faq: [
      { q: '¿Puede la IA responder preguntas sobre un episodio de podcast?', a: 'Sí, si la app tiene la transcripción del episodio. En Podpin, Ask Podpin responde a partir de tus episodios, transcripciones, pins y notas, y enlaza cada respuesta con el momento del audio.' },
      { q: '¿Conoce podcasts que no he guardado?', a: 'No. Solo usa lo que hay en tu biblioteca de Podpin. Añade primero el episodio y deja que Podpin lo transcriba.' },
      { q: '¿En qué dispositivos funciona?', a: 'Podpin funciona en iPhone y iPad con iOS o iPadOS 26 o posterior y en Mac con chip Apple M1 o posterior y macOS 26. La IA en el dispositivo también depende de la disponibilidad del modelo.' },
    ],
    related: ['private-ai-podcast-player', 'podcast-app-with-notes', 'guides/find-a-podcast-quote'], sources: [appStore],
  },
  {
    slug: 'ask-podpin', locale: 'de', group: 'features', published, updated,
    title: 'Ask Podpin: Fragen zu gespeicherten Podcasts stellen | Podpin',
    heading: 'Ask Podpin: Fragen zu deinen gespeicherten Podcasts stellen',
    description: 'Ask Podpin beantwortet Fragen aus deinen gespeicherten Folgen, Transkripten, Pins und Notizen – mit Links zur genauen Stelle im Audio.',
    intro: 'Du weißt noch, dass jemand etwas Nützliches erklärt hat, aber nicht mehr, in welcher Folge. Mit Ask Podpin stellst du die Frage in deinen eigenen Worten. Podpin antwortet aus dem, was du schon gespeichert hast, und verlinkt die genaue Stelle, damit du nachhören kannst.',
    answer: 'Ja. Podpin beantwortet Fragen zu Podcasts, die du gehört hast. Ask Podpin, verfügbar seit Version 1.3.5, durchsucht deine gespeicherten Folgen, Transkripte, Pins und Notizen, schreibt eine kurze Antwort und verlinkt jeden Punkt mit einem Zeitstempel in der Folge. Die Antworten stammen aus deiner Bibliothek, nicht aus dem Web.',
    image: 'episode-detail', imageAlt: 'Podpin-Folgenansicht mit Transkript und KI-Werkzeugen',
    sections: [
      { heading: 'Was ist Ask Podpin?', paragraphs: ['Ask Podpin ist ein Fragefeld für deine Podcast-Bibliothek. Statt Folgen durchzuscrollen oder Suchbegriffe zu raten, fragst du etwa „Was hat der Gast über Preisexperimente gesagt?“, und Podpin sucht Belege in deinen gespeicherten Inhalten.', 'Die Antwort enthält Links mit Zeitstempel. Ein Tipp darauf springt zu dieser Stelle der Folge, damit du die Passage im Zusammenhang hörst, bevor du sie zitierst. Die Funktion kam mit Podpin 1.3.5, erschienen am 7. Oktober 2026.'] },
      { heading: 'Was kann ich fragen?', paragraphs: ['Ideen, Personen, Beispiele und Ratschläge, die du gehört hast. Am besten funktionieren konkrete Fragen zu gespeicherten oder transkribierten Folgen.'], bullets: ['„Welche Folge hat erklärt, wie man Kundeninterviews führt?“', '„Welche drei Gründe hat die Gästin für ihren Jobwechsel genannt?“', '„Fasse zusammen, was meine Pins über Schlaf sagen.“'], after: ['Du kannst über dein gesamtes gespeichertes Wissen fragen oder in einer Folge mit Ask This Episode nur diese Unterhaltung befragen. Für ein wörtliches Zitat hilft die Anleitung [So findest du ein Zitat in einem Podcast](@guides/find-a-podcast-quote).'] },
      { heading: 'Woher kommen die Antworten?', paragraphs: ['Nur aus deiner Podpin-Bibliothek: gespeicherte Folgen und ihre Transkripte, deine Pins, deine Notizen und die für diese Folgen erzeugten Kernaussagen. Ask Podpin durchsucht weder das Web noch Podcasts, die du nicht hinzugefügt hast.', 'Jede Antwort nennt die verwendeten Passagen. Wenn ein Link eine Aussage nicht stützt, gilt das Audio. Prüfe Namen, Zahlen und Zitate, bevor du dich darauf verlässt.'] },
      { heading: 'Läuft Ask Podpin auf meinem Gerät?', paragraphs: ['Ask Podpin nutzt den KI-Modus, den du wählst. Im Gerätemodus entsteht die Antwort auf deinem iPhone, iPad oder Mac; der optionale Cloud-Modus sendet die Frage und die relevanten Belege zur Verarbeitung. Die Transkription läuft immer auf dem Gerät. Ist kein Modell verfügbar, zeigt Podpin trotzdem die passenden Stellen als Suchergebnisse. Mehr dazu unter [private KI](@private-ai-podcast-player).'] },
      { heading: 'Ist Ask Podpin kostenlos?', paragraphs: ['Podpin ist kostenlos. Fragen über alle gespeicherten Pins und Kernaussagen gehören zu Podpin Premium, zusammen mit Transkripten, KI-Zusammenfassungen, Pins und Synchronisierung. In Deutschland kostet Premium im App Store 4,99 € im Monat oder 19,99 € im Jahr (Stand 26. November 2026); Details auf der [Preisseite](@pricing) (Englisch).'] },
    ],
    faq: [
      { q: 'Kann KI Fragen zu einer Podcast-Folge beantworten?', a: 'Ja, wenn die App das Transkript der Folge hat. In Podpin beantwortet Ask Podpin Fragen aus deinen Folgen, Transkripten, Pins und Notizen und verlinkt die passende Stelle im Audio.' },
      { q: 'Kennt Ask Podpin Podcasts, die ich nicht gespeichert habe?', a: 'Nein. Es nutzt nur deine Podpin-Bibliothek. Füge die Folge zuerst hinzu und lass Podpin sie transkribieren.' },
      { q: 'Auf welchen Geräten funktioniert es?', a: 'Podpin läuft auf iPhone und iPad mit iOS bzw. iPadOS 26 oder neuer und auf Macs mit Apple M1 oder neuer und macOS 26. KI auf dem Gerät hängt außerdem von der Modellverfügbarkeit ab.' },
    ],
    related: ['private-ai-podcast-player', 'podcast-app-with-notes', 'guides/find-a-podcast-quote'], sources: [appStore],
  },
  {
    slug: 'ask-podpin', locale: 'fr', group: 'features', published, updated,
    title: 'Ask Podpin : posez des questions sur vos podcasts | Podpin',
    heading: 'Ask Podpin : interrogez les podcasts que vous avez enregistrés',
    description: 'Ask Podpin répond à partir de vos épisodes, transcriptions, pins et notes enregistrés, avec des liens vers le passage exact de l’audio.',
    intro: 'Vous vous souvenez qu’un invité a expliqué quelque chose d’utile, mais pas dans quel épisode. Avec Ask Podpin, vous posez la question avec vos mots et Podpin répond à partir de ce que vous avez déjà enregistré, avec un lien vers le passage exact pour l’écouter et vérifier.',
    answer: 'Oui. Podpin peut répondre à des questions sur les podcasts que vous avez écoutés. Ask Podpin, disponible depuis la version 1.3.5, cherche dans vos épisodes enregistrés, transcriptions, pins et notes, rédige une réponse courte et relie chaque point à un horodatage de l’épisode. Il répond à partir de votre bibliothèque, pas du Web.',
    image: 'episode-detail', imageAlt: 'Écran d’épisode Podpin avec transcription et outils IA',
    sections: [
      { heading: 'Qu’est-ce qu’Ask Podpin ?', paragraphs: ['C’est un champ de question pour votre bibliothèque de podcasts. Au lieu de faire défiler les épisodes ou de deviner un mot-clé, vous demandez par exemple « Qu’a dit l’invité sur les tests de prix ? » et Podpin cherche des éléments dans ce que vous avez enregistré.', 'La réponse contient des liens horodatés. En ouvrant un lien, vous arrivez à ce moment de l’épisode pour écouter le passage dans son contexte avant de le citer. La fonction est arrivée avec Podpin 1.3.5, publié le 7 octobre 2026.'] },
      { heading: 'Que puis-je demander ?', paragraphs: ['Des idées, des personnes, des exemples et des conseils entendus. Les questions précises sur des épisodes enregistrés ou transcrits fonctionnent le mieux.'], bullets: ['« Quel épisode expliquait comment mener un entretien client ? »', '« Quelles trois raisons l’invitée a-t-elle données pour changer de poste ? »', '« Résume ce que disent mes pins sur le sommeil. »'], after: ['Vous pouvez interroger toute votre bibliothèque ou ouvrir un épisode et utiliser Ask This Episode pour limiter la question à cette conversation. Pour une citation exacte, lisez [comment retrouver une citation dans un podcast](@guides/find-a-podcast-quote).'] },
      { heading: 'D’où viennent les réponses ?', paragraphs: ['Uniquement de votre bibliothèque Podpin : épisodes enregistrés et leurs transcriptions, vos pins, vos notes et les idées clés générées pour ces épisodes. Ask Podpin ne cherche ni sur le Web ni dans des podcasts que vous n’avez pas ajoutés.', 'Chaque réponse indique les passages utilisés. Si un lien ne confirme pas une affirmation, fiez-vous à l’audio. Vérifiez noms, chiffres et citations avant de les utiliser.'] },
      { heading: 'Ask Podpin fonctionne-t-il sur mon appareil ?', paragraphs: ['Ask Podpin utilise le mode IA que vous choisissez. En mode sur l’appareil, la réponse est générée sur votre iPhone, iPad ou Mac ; le mode cloud, optionnel, envoie la question et les extraits pertinents pour traitement. La transcription se fait toujours sur l’appareil. Si aucun modèle n’est disponible, Podpin affiche quand même les passages correspondants comme résultats de recherche. Plus de détails sur la page [IA privée](@private-ai-podcast-player).'] },
      { heading: 'Ask Podpin est-il gratuit ?', paragraphs: ['Podpin est gratuit au téléchargement. Interroger l’ensemble de vos pins et idées enregistrés fait partie de Podpin Premium, avec les transcriptions, les résumés IA, les pins et la synchronisation. En France, Premium coûte 4,99 € par mois ou 19,99 € par an sur l’App Store (vérifié le 26 novembre 2026) ; voir les [tarifs](@pricing), en anglais.'] },
    ],
    faq: [
      { q: 'Une IA peut-elle répondre à des questions sur un épisode de podcast ?', a: 'Oui, si l’application dispose de la transcription. Dans Podpin, Ask Podpin répond à partir de vos épisodes, transcriptions, pins et notes, et renvoie au moment précis de l’audio.' },
      { q: 'Ask Podpin connaît-il des podcasts que je n’ai pas enregistrés ?', a: 'Non. Il n’utilise que votre bibliothèque Podpin. Ajoutez d’abord l’épisode et laissez Podpin le transcrire.' },
      { q: 'Sur quels appareils fonctionne-t-il ?', a: 'Podpin fonctionne sur iPhone et iPad avec iOS ou iPadOS 26 ou ultérieur, et sur Mac avec puce Apple M1 ou ultérieure et macOS 26. L’IA sur l’appareil dépend aussi de la disponibilité du modèle.' },
    ],
    related: ['private-ai-podcast-player', 'podcast-app-with-notes', 'guides/find-a-podcast-quote'], sources: [appStore],
  },
];
