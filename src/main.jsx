import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { Languages, MapPin, Heart, Search, ShieldAlert, Volume2, Copy, WifiOff, Globe2, MessageCircle, Bookmark } from "lucide-react";
import "./style.css";

const destinations = [
  { code:"ja", name:"Japan", language:"Japanese", greeting:"こんにちは", polite:"すみません。助けていただけますか？", thanks:"ありがとうございます", note:"Use polite forms with strangers. A small bow and calm tone are appreciated." },
  { code:"fr", name:"France", language:"French", greeting:"Bonjour", polite:"Excusez-moi, pourriez-vous m'aider ?", thanks:"Merci beaucoup", note:"Start with Bonjour before asking a question. Use vous with people you do not know." },
  { code:"in", name:"India", language:"Hindi", greeting:"नमस्ते", polite:"माफ़ कीजिए, क्या आप मेरी मदद कर सकते हैं?", thanks:"बहुत धन्यवाद", note:"Use a respectful greeting. Local languages vary widely by region." },
  { code:"bd", name:"Bangladesh", language:"Bangla", greeting:"আসসালামু আলাইকুম", polite:"মাফ করবেন, আপনি কি আমাকে সাহায্য করতে পারবেন?", thanks:"অনেক ধন্যবাদ", note:"Use আপনি for respectful conversation; regional wording and pronunciation vary." },
  { code:"de", name:"Germany", language:"German", greeting:"Guten Tag", polite:"Entschuldigen Sie, könnten Sie mir bitte helfen?", thanks:"Vielen Dank", note:"Use Sie for formal situations and strangers." },
  { code:"es", name:"Spain", language:"Spanish", greeting:"Hola", polite:"Disculpe, ¿podría ayudarme?", thanks:"Muchas gracias", note:"Use usted for formal situations; regional usage varies." }
];

const phraseSets = [
  { id:"help", category:"Emergency", icon:"🚨", en:"I need help.", translations:{ja:"助けが必要です。",fr:"J'ai besoin d'aide.",in:"मुझे मदद चाहिए।",bd:"আমার সাহায্য দরকার।",de:"Ich brauche Hilfe.",es:"Necesito ayuda."} },
  { id:"hospital", category:"Emergency", icon:"🏥", en:"Please take me to a hospital.", translations:{ja:"病院に連れて行ってください。",fr:"Veuillez m'emmener à l'hôpital.",in:"कृपया मुझे अस्पताल ले चलिए।",bd:"দয়া করে আমাকে হাসপাতালে নিয়ে চলুন।",de:"Bitte bringen Sie mich ins Krankenhaus.",es:"Por favor, lléveme al hospital."} },
  { id:"police", category:"Emergency", icon:"🛡️", en:"Please call the police.", translations:{ja:"警察を呼んでください。",fr:"Appelez la police, s'il vous plaît.",in:"कृपया पुलिस को बुलाइए।",bd:"দয়া করে পুলিশ ডাকুন।",de:"Bitte rufen Sie die Polizei.",es:"Por favor, llame a la policía."} },
  { id:"water", category:"Restaurant", icon:"💧", en:"A glass of water, please.", translations:{ja:"お水を一杯ください。",fr:"Un verre d'eau, s'il vous plaît.",in:"कृपया एक गिलास पानी दीजिए।",bd:"দয়া করে এক গ্লাস পানি দিন।",de:"Ein Glas Wasser, bitte.",es:"Un vaso de agua, por favor."} },
  { id:"price", category:"Market", icon:"💰", en:"How much does this cost?", translations:{ja:"これはいくらですか？",fr:"Combien ça coûte ?",in:"यह कितने का है?",bd:"এটার দাম কত?",de:"Wie viel kostet das?",es:"¿Cuánto cuesta esto?"} },
  { id:"taxi", category:"Transport", icon:"🚕", en:"Please take me to this address.", translations:{ja:"この住所までお願いします。",fr:"Veuillez m'emmener à cette adresse.",in:"कृपया मुझे इस पते पर ले चलिए।",bd:"দয়া করে আমাকে এই ঠিকানায় নিয়ে চলুন।",de:"Bitte bringen Sie mich zu dieser Adresse.",es:"Por favor, lléveme a esta dirección."} },
  { id:"toilet", category:"Public places", icon:"🚻", en:"Where is the restroom?", translations:{ja:"トイレはどこですか？",fr:"Où sont les toilettes ?",in:"शौचालय कहाँ है?",bd:"টয়লেট কোথায়?",de:"Wo ist die Toilette?",es:"¿Dónde está el baño?"} },
  { id:"allergy", category:"Hospital", icon:"⚕️", en:"I have an allergy.", translations:{ja:"アレルギーがあります。",fr:"J'ai une allergie.",in:"मुझे एलर्जी है।",bd:"আমার অ্যালার্জি আছে।",de:"Ich habe eine Allergie.",es:"Tengo una alergia."} },
  { id:"slow", category:"Conversation", icon:"🐢", en:"Please speak slowly.", translations:{ja:"ゆっくり話してください。",fr:"Parlez lentement, s'il vous plaît.",in:"कृपया धीरे बोलिए।",bd:"দয়া করে আস্তে কথা বলুন।",de:"Sprechen Sie bitte langsam.",es:"Hable despacio, por favor."} }
];

function App() {
  const [country,setCountry] = useState("ja");
  const [situation,setSituation] = useState("All");
  const [query,setQuery] = useState("");
  const [tab,setTab] = useState("translate");
  const [tone,setTone] = useState("Polite");
  const [saved,setSaved] = useState([]);
  const [input,setInput] = useState("");
  const place = destinations.find(d=>d.code===country);
  const visible = useMemo(()=>phraseSets.filter(p=>(situation==="All"||p.category===situation) && (p.en.toLowerCase().includes(query.toLowerCase())||p.translations[country].toLowerCase().includes(query.toLowerCase()))),[situation,query,country]);
  const result = input.trim() ? (phraseSets.find(p=>p.en.toLowerCase()===input.trim().toLowerCase())?.translations[country] || "This starter version includes a verified-in-app phrasebook. General AI translation will be added with downloadable language packs.") : "";
  const copy = async text => { try { await navigator.clipboard.writeText(text); alert("Copied"); } catch { alert("Copy is not available in this browser."); } };
  const speak = text => { if (!("speechSynthesis" in window)) return alert("Speech playback is not supported on this device."); const utterance = new SpeechSynthesisUtterance(text); utterance.lang = ({ja:"ja-JP",fr:"fr-FR",in:"hi-IN",bd:"bn-BD",de:"de-DE",es:"es-ES"})[country]; speechSynthesis.speak(utterance); };
  const toggleSave = id => setSaved(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  return <div className="app">
    <header className="topbar"><div className="brand"><div className="brand-icon"><Globe2 size={22}/></div><div><b>TravelTalk</b><small>Universal Travel Translator</small></div></div><span className="offline"><WifiOff size={14}/> Offline-ready</span></header>
    <main>
      <section className="hero"><span className="eyebrow">TRAVEL WITH CONFIDENCE</span><h1>Say it right.<br/><em>Wherever you go.</em></h1><p>Helpful phrases, local etiquette and emergency words — even when you're offline.</p></section>
      <section className="country-panel">
        <label><MapPin size={16}/> I'M TRAVELLING TO</label>
        <select value={country} onChange={e=>setCountry(e.target.value)}>{destinations.map(d=><option key={d.code} value={d.code}>{d.name} · {d.language}</option>)}</select>
        <div className="culture"><span>✦ LOCAL CULTURE TIP</span><p>{place.note}</p></div>
      </section>
      <nav className="tabs">{[["translate","Translate"],["phrases","Phrasebook"],["emergency","SOS card"]].map(([id,label])=><button key={id} className={tab===id?"active":""} onClick={()=>setTab(id)}>{label}</button>)}</nav>
      {tab==="translate" && <section className="panel">
        <div className="section-head"><div><span className="eyebrow">QUICK COMMUNICATION</span><h2>What do you want to say?</h2></div><Languages/></div>
        <textarea value={input} onChange={e=>setInput(e.target.value)} placeholder="Type a phrase in English (try: I need help.)"/>
        <div className="tone-row"><span>Speaking style</span><div>{["Polite","Casual","Urgent"].map(t=><button key={t} className={tone===t?"selected":""} onClick={()=>setTone(t)}>{t}</button>)}</div></div>
        {result && <div className="translation"><small>{place.language} · {tone} style</small><p>{result}</p><div><button onClick={()=>copy(result)}><Copy size={15}/> Copy</button><button onClick={()=>speak(result)}><Volume2 size={15}/> Speak</button></div></div>}
        <p className="hint">This first release uses a built-in phrase library. Full free-text offline translation and downloadable language packs are planned next.</p>
      </section>}
      {tab==="phrases" && <section className="panel">
        <div className="section-head"><div><span className="eyebrow">READY-TO-USE WORDS</span><h2>Travel phrasebook</h2></div><Bookmark/></div>
        <div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search phrases..."/></div>
        <div className="filters">{["All","Emergency","Restaurant","Market","Transport","Hospital","Public places","Conversation"].map(c=><button key={c} className={situation===c?"selected":""} onClick={()=>setSituation(c)}>{c}</button>)}</div>
        <div className="phrase-list">{visible.map(p=><article className="phrase" key={p.id}><div className="phrase-top"><span>{p.icon} {p.category}</span><button aria-label="Save phrase" onClick={()=>toggleSave(p.id)}><Heart size={17} fill={saved.includes(p.id)?"currentColor":"none"}/></button></div><b>{p.en}</b><p>{p.translations[country]}</p><button className="speak" onClick={()=>speak(p.translations[country])}><Volume2 size={15}/> Listen</button></article>)}</div>
      </section>}
      {tab==="emergency" && <section className="panel sos">
        <div className="sos-icon"><ShieldAlert size={30}/></div><span className="eyebrow">SHOW THIS SCREEN WHEN NEEDED</span><h2>I NEED HELP</h2><p className="local-phrase">{place.polite}</p><p className="english">I am a traveller. I need help. Please contact emergency services or someone I trust.</p><div className="sos-actions"><button onClick={()=>copy(place.polite+"\nI am a traveller. I need help.")}><Copy size={16}/> Copy SOS message</button><button onClick={()=>speak(place.polite)}><Volume2 size={16}/> Play phrase</button></div><small>Emergency numbers differ by country. This app does not place emergency calls.</small>
      </section>}
      <section className="bottom-note"><MessageCircle size={17}/><p>Be kind, be patient, and let local customs guide the conversation.</p></section>
    </main>
    <footer>TRAVELTALK · VERSION 0.1.0 <span>Made for real-world journeys</span></footer>
  </div>;
}

createRoot(document.getElementById("root")).render(<App/>);
if ("serviceWorker" in navigator && import.meta.env.PROD) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
