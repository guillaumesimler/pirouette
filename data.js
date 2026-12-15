/* ============================================================
   Contenu pédagogique — tiré des leçons de révision de Toussaint (CM1)
   ★ = CE2/CM1/CM2   ★★ = CM1/CM2   ★★★ = CM2 (défi)
   Le bloc AUDIO_DATA est lu par tools/make_audio.py : garder du JSON valide.
   Un mot : gap = le mot avec, entre crochets, les lettres où se cache l'erreur ;
   alt = 3 façons fausses d'écrire ces lettres (jamais un vrai mot). Les 3 mauvaises
   orthographes proposées sont fabriquées à partir de gap et alt.
   cat = nom, verbe (infinitif), adj (au masculin) ou mot : la piste noire l'affiche.
   ============================================================ */

const AUDIO_DATA = /*JSON-START*/{
  "dictee": [
    {"id":"pied","t":8,"s":1,"w":"un pied","cat":"nom","say":"un pied","gap":"un pi[ed]","alt":["é","et","er"],"tip":"Un pied : p-i-e-d, le d est muet."},
    {"id":"effort","t":8,"s":1,"w":"un effort","cat":"nom","say":"un effort","gap":"un [eff]ort","alt":["ef","éff","èff"],"tip":"Deux f, pas d'accent, et un t muet à la fin, comme dans « fort »."},
    {"id":"regard","t":8,"s":1,"w":"un regard","cat":"nom","say":"un regard","gap":"un regar[d]","alt":["","t","s"],"tip":"Le d muet s'entend dans « regarder »."},
    {"id":"eclat","t":8,"s":1,"w":"un éclat","cat":"nom","say":"un éclat","gap":"un écla[t]","alt":["","s","d"],"tip":"Le t muet s'entend dans « éclater »."},
    {"id":"bete","t":8,"s":1,"w":"la bête","cat":"nom","say":"la bête. Une bête sauvage.","gap":"la b[ê]te","alt":["è","e","é"],"tip":"Un accent circonflexe sur le ê."},
    {"id":"herbe","t":8,"s":1,"w":"l'herbe","cat":"nom","say":"l'herbe","gap":"l'[he]rbe","alt":["e","hè","hé"],"tip":"Un h muet au début, et pas d'accent : l'herbe."},
    {"id":"angoisse","t":8,"s":1,"w":"l'angoisse","cat":"nom","say":"l'angoisse","gap":"l'angoi[ss]e","alt":["s","c","ç"],"tip":"Deux s entre deux voyelles pour faire le son [s]."},
    {"id":"oeil","t":8,"s":2,"w":"un œil","cat":"nom","say":"un œil","gap":"un [œ]il","alt":["eu","œu","e"],"tip":"Le o et le e sont collés : œ, puis « il »."},
    {"id":"yeux","t":8,"s":2,"w":"les yeux","cat":"nom","say":"les yeux","gap":"les yeu[x]","alt":["s","","t"],"tip":"Un œil, des yeux : le pluriel se termine par x."},
    {"id":"apparition","t":8,"s":2,"w":"l'apparition","cat":"nom","say":"l'apparition","gap":"l'appari[t]ion","alt":["ss","s","c"],"tip":"Deux p, et « tion » se lit [sion]."},
    {"id":"entend","t":8,"s":1,"w":"il entend","cat":"mot","say":"il entend","gap":"il enten[d]","alt":["t","","s"],"tip":"Entendre → il entend : le d du radical reste."},
    {"id":"dit","t":8,"s":2,"w":"il dit","cat":"mot","say":"il dit. Il dit bonjour.","gap":"il di[t]","alt":["s","","ts"],"tip":"Avec il : il dit (je dis, tu dis, il dit)."},
    {"id":"tient","t":8,"s":2,"w":"il tient","cat":"mot","say":"il tient","gap":"il tien[t]","alt":["s","","d"],"tip":"Avec il : il tient (je tiens, tu tiens, il tient)."},
    {"id":"enhardit","t":8,"s":3,"w":"il s'enhardit","cat":"mot","say":"il s'enhardit","gap":"il s'[enh]ardit","alt":["en","anh","enn"],"tip":"S'enhardir = devenir hardi (courageux) : en + hardi + t."},
    {"id":"glisser","t":8,"s":1,"w":"glisser","cat":"verbe","say":"glisser","gap":"gli[ss]er","alt":["s","c","ç"],"tip":"Deux s entre deux voyelles."},
    {"id":"obliger","t":8,"s":1,"w":"obliger","cat":"verbe","say":"obliger","gap":"obli[g]er","alt":["j","gg","gu"],"tip":"Le g devant e fait le son [j]."},
    {"id":"repeter","t":8,"s":1,"w":"répéter","cat":"verbe","say":"répéter","gap":"rép[é]ter","alt":["è","e","ê"],"tip":"Deux accents aigus : r-é-p-é-ter."},
    {"id":"approcher","t":8,"s":1,"w":"s'approcher","cat":"verbe","say":"s'approcher","gap":"s'a[ppro]cher","alt":["pro","pprau","pprô"],"tip":"Deux p, et un o tout simple : s'approcher."},
    {"id":"etouffer","t":8,"s":1,"w":"étouffer","cat":"verbe","say":"étouffer","gap":"étou[ffer]","alt":["fer","pher","ffet"],"tip":"Deux f, et -er à la fin : étouffer."},
    {"id":"affoler","t":8,"s":2,"w":"s'affoler","cat":"verbe","say":"s'affoler","gap":"s'a[ffol]er","alt":["fol","ffoll","phol"],"tip":"Deux f, un seul l : s'affoler (comme « fou, folle »)."},
    {"id":"arreter","t":8,"s":1,"w":"s'arrêter","cat":"verbe","say":"s'arrêter","gap":"s'a[rrê]ter","alt":["rê","rrè","rre"],"tip":"Deux r et un accent circonflexe : s'arrêter."},
    {"id":"fixer","t":8,"s":3,"w":"fixer","cat":"verbe","say":"fixer","gap":"fi[x]er","alt":["ks","cs","xs"],"tip":"La lettre x fait à elle seule le son [ks]."},
    {"id":"estce","t":8,"s":3,"w":"est-ce","cat":"mot","say":"Est-ce un homme ?","gap":"es[t-c]e","alt":["-c","t-s","tc"],"tip":"Est-ce = est + ce, reliés par un trait d'union.","prompt":"Écoute la phrase. Comment s'écrit le <b>premier mot</b> ?"},
    {"id":"grand","t":8,"s":1,"w":"grand","cat":"adj","say":"grand","gap":"gr[and]","alt":["an","ant","end"],"tip":"Le d muet s'entend au féminin : grande."},
    {"id":"dernier","t":8,"s":1,"w":"dernier","cat":"adj","say":"dernier","gap":"derni[er]","alt":["é","et","ez"],"tip":"Le r muet… et au féminin : dernière."},
    {"id":"immobile","t":8,"s":2,"w":"immobile","cat":"adj","say":"immobile","gap":"i[mm]obile","alt":["m","nm","mn"],"tip":"Deux m, et un e à la fin."},
    {"id":"ferme","t":8,"s":3,"w":"ferme","cat":"adj","say":"ferme","gap":"f[e]rme","alt":["è","ê","é"],"tip":"Pas d'accent : le e est devant deux consonnes (r, m)."},
    {"id":"plus","t":8,"s":1,"w":"plus","cat":"mot","say":"plus. Il court plus vite.","gap":"plu[s]","alt":["ss","x","se"],"tip":"Un s muet à la fin : plus."},
    {"id":"atravers","t":8,"s":1,"w":"à travers","cat":"mot","say":"à travers","gap":"à traver[s]","alt":["","t","d"],"tip":"Un accent sur à, et un s muet à la fin de travers."},
    {"id":"machinalement","t":8,"s":1,"w":"machinalement","cat":"mot","say":"machinalement","gap":"machina[leme]nt","alt":["lme","lleme","lema"],"tip":"machinal + e + ment."},
    {"id":"cependant","t":8,"s":1,"w":"cependant","cat":"mot","say":"cependant","gap":"cepend[ant]","alt":["ent","an","and"],"tip":"ce + pendant."},
    {"id":"enriant","t":8,"s":2,"w":"en riant","cat":"mot","say":"en riant","gap":"en ri[ant]","alt":["an","and","yant"],"tip":"en + riant (du verbe rire)."},
    {"id":"lui","t":8,"s":1,"w":"lui","cat":"mot","say":"lui. Je lui parle.","gap":"l[ui]","alt":["uie","uy","hui"],"tip":"Lui : l-u-i, sans e ni h."},

    {"id":"poing","t":9,"s":1,"w":"un poing","cat":"nom","say":"un poing. Il serre le poing.","gap":"un poin[g]","alt":["","gt","gue"],"tip":"Le g muet de poing… comme dans « poignée »."},
    {"id":"dent","t":9,"s":3,"w":"une dent","cat":"nom","say":"une dent","gap":"une d[ent]","alt":["ant","en","end"],"tip":"Le t muet s'entend dans « dentiste »."},
    {"id":"menton","t":9,"s":3,"w":"le menton","cat":"nom","say":"le menton","gap":"le m[en]ton","alt":["an","em","ent"],"tip":"men + ton."},
    {"id":"chat","t":9,"s":1,"w":"un chat","cat":"nom","say":"un chat. Le chat dort.","gap":"un cha[t]","alt":["","d","tt"],"tip":"Le t muet s'entend dans « chaton »."},
    {"id":"griffe","t":9,"s":1,"w":"une griffe","cat":"nom","say":"une griffe","gap":"une gri[ffe]","alt":["fe","ff","phe"],"tip":"Deux f, et un e à la fin."},
    {"id":"raie","t":9,"s":1,"w":"une raie","cat":"nom","say":"une raie. Une raie partage le dos du bouc.","gap":"une r[aie]","alt":["è","ée","aix"],"tip":"r + aie, comme dans « la haie »."},
    {"id":"pelemele","t":9,"s":2,"w":"pêle-mêle","cat":"mot","say":"pêle-mêle","gap":"p[ê]le-mêle","alt":["è","e","é"],"tip":"Deux accents circonflexes et un trait d'union."},
    {"id":"brebis","t":9,"s":2,"w":"une brebis","cat":"nom","say":"une brebis","gap":"une brebi[s]","alt":["","t","e"],"tip":"Un s muet, même au singulier : une brebis."},
    {"id":"queue","t":9,"s":3,"w":"la queue","cat":"nom","say":"la queue","gap":"la qu[eue]","alt":["eu","eut","eus"],"tip":"q-u-e-u-e : deux fois « ue »."},
    {"id":"avancer","t":9,"s":1,"w":"avancer","cat":"verbe","say":"avancer","gap":"avan[c]er","alt":["s","ç","ss"],"tip":"c devant e fait déjà [s] : pas de cédille."},
    {"id":"ronger","t":9,"s":2,"w":"ronger","cat":"verbe","say":"ronger","gap":"ron[g]er","alt":["j","gg","gu"],"tip":"g devant e fait le son [j]."},
    {"id":"attraper","t":9,"s":1,"w":"attraper","cat":"verbe","say":"attraper","gap":"a[ttra]per","alt":["tra","ttrap","ttrâ"],"tip":"Deux t, un seul p."},
    {"id":"occuper","t":9,"s":1,"w":"occuper","cat":"verbe","say":"occuper","gap":"o[ccu]per","alt":["cu","ccup","cqu"],"tip":"Deux c, un seul p."},
    {"id":"rever","t":9,"s":3,"w":"rêver","cat":"verbe","say":"rêver","gap":"r[ê]ver","alt":["è","e","é"],"tip":"Accent circonflexe : rêver, un rêve."},
    {"id":"jeter","t":9,"s":3,"w":"jeter","cat":"verbe","say":"jeter","gap":"[jet]er","alt":["jett","get","jèt"],"tip":"Un j, un seul t et pas d'accent : jeter."},
    {"id":"innocent","t":9,"s":1,"w":"innocent","cat":"adj","say":"innocent","gap":"i[nnoc]ent","alt":["noc","nnos","nnoss"],"tip":"Deux n, et « cent » à la fin."},
    {"id":"ancien","t":9,"s":2,"w":"ancien","cat":"adj","say":"ancien","gap":"[anc]ien","alt":["enc","ans","anç"],"tip":"an + c + ien : ancien (au féminin : ancienne)."},
    {"id":"long","t":9,"s":1,"w":"long","cat":"adj","say":"long. Le chemin est long.","gap":"lon[g]","alt":["","t","gt"],"tip":"Le g muet s'entend au féminin : longue."},
    {"id":"bien","t":9,"s":1,"w":"bien","cat":"mot","say":"bien","gap":"b[ien]","alt":["ein","ient","iin"],"tip":"b + ien, comme un chien."},
    {"id":"dans","t":9,"s":1,"w":"dans","cat":"mot","say":"dans. Le lapin est dans le terrier.","gap":"dan[s]","alt":["t","ss","d"],"tip":"Dans (= à l'intérieur) se termine par un s muet."},
    {"id":"moins","t":9,"s":3,"w":"moins","cat":"mot","say":"moins","gap":"moin[s]","alt":["","t","ss"],"tip":"Un s muet à la fin, comme « plus »."},
    {"id":"apres","t":9,"s":1,"w":"après","cat":"mot","say":"après","gap":"apr[è]s","alt":["é","e","ê"],"tip":"Accent grave : après."},
    {"id":"aussi","t":9,"s":1,"w":"aussi","cat":"mot","say":"aussi","gap":"au[ss]i","alt":["s","c","ç"],"tip":"Deux s entre deux voyelles."},
    {"id":"ailleurs","t":9,"s":2,"w":"ailleurs","cat":"mot","say":"ailleurs","gap":"ailleur[s]","alt":["","t","x"],"tip":"Toujours un s à la fin : ailleurs."}
  ],
  "extra": [
    {"id":"lapin","say":"un lapin"}
  ]
}/*JSON-END*/;

/* Le son « on / en / an / in » — d'après le tableau du Texte 9 */
const SONS = [
  {audio:"dent", gap:"une d▢t", ans:"en"},
  {audio:"menton", gap:"le m▢ton", ans:"en"},
  {audio:"menton", gap:"le ment▢", ans:"on"},
  {audio:"grand", gap:"gr▢d", ans:"an"},
  {audio:"entend", gap:"il ▢tend", ans:"en"},
  {audio:"cependant", gap:"cepend▢t", ans:"an"},
  {audio:"angoisse", gap:"l'▢goisse", ans:"an"},
  {audio:"avancer", gap:"av▢cer", ans:"an"},
  {audio:"ronger", gap:"r▢ger", ans:"on"},
  {audio:"innocent", gap:"innoc▢t", ans:"en"},
  {audio:"ancien", gap:"▢cien", ans:"an"},
  {audio:"long", gap:"l▢g", ans:"on"},
  {audio:"bien", gap:"bi▢", ans:"en"},
  {audio:"dans", gap:"d▢s", ans:"an"},
  {audio:"enriant", gap:"en ri▢t", ans:"an"},
  {audio:"lapin", gap:"un lap▢", ans:"in"}
];

/* Leçon 15 — Le présent des verbes irréguliers (3e groupe) */
const CONJ = {
  faire:   {f:["fais","fais","fait","faisons","faites","font"], bad:["faisez","faisent","fesons","faient"]},
  aller:   {f:["vais","vas","va","allons","allez","vont"], bad:["allent","allont","alle","vaient"]},
  dire:    {f:["dis","dis","dit","disons","dites","disent"], bad:["disez","dient","dits","dissons"]},
  venir:   {f:["viens","viens","vient","venons","venez","viennent"], bad:["venent","viennons","vienez","venont"]},
  prendre: {f:["prends","prends","prend","prenons","prenez","prennent"], bad:["prendons","prendez","prendent","prent"]},
  voir:    {f:["vois","vois","voit","voyons","voyez","voient"], bad:["voyent","voiez","voions","voye"]},
  vouloir: {f:["veux","veux","veut","voulons","voulez","veulent"], bad:["voulent","veulons","veuts","voulont"]},
  pouvoir: {f:["peux","peux","peut","pouvons","pouvez","peuvent"], bad:["pouvent","peuvons","peuts","pouvont"]}
};

/* Leçon 10 — Les compléments circonstanciels. [[ ]] = groupe à analyser */
const CC = [
  {s:"[[Dans les bois]], j'ai trouvé des champignons.", t:"lieu"},
  {s:"J'ai trouvé des champignons [[hier matin]].", t:"temps"},
  {s:"Le lapin dort [[dans son terrier]].", t:"lieu"},
  {s:"[[Sur la route]], Rémi aperçoit un géant.", t:"lieu"},
  {s:"Les oies sauvages migrent [[en Afrique]].", t:"lieu"},
  {s:"Le bouc s'avance [[en tête du troupeau]].", t:"lieu"},
  {s:"Elena range ses cahiers [[dans son cartable]].", t:"lieu"},
  {s:"[[L'hiver]], les oies sauvages migrent en Afrique.", t:"temps"},
  {s:"Le lapin Lenoir mange [[toute la journée]].", t:"temps"},
  {s:"[[Pendant les vacances]], Elena révise ses leçons.", t:"temps"},
  {s:"[[À midi]], la cloche de l'école sonne.", t:"temps"},
  {s:"[[Chaque soir]], Pirouette compte ses carottes.", t:"temps"},
  {s:"Rémi répète [[machinalement]] : « La bête ! »", t:"maniere"},
  {s:"Le chat marche [[sans bruit]].", t:"maniere"},
  {s:"Les brebis suivent le bouc [[pêle-mêle]].", t:"maniere"},
  {s:"Elena écrit sa dictée [[avec soin]].", t:"maniere"},
  {s:"Le maître lui parle [[en riant]].", t:"maniere"},
  {s:"Le lapin ronge l'herbe [[lentement]].", t:"maniere"},
  {s:"[[À cause des griffes]], la souris est morte.", t:"cause"},
  {s:"Le bouc est moins fier de sa barbe [[parce que la chèvre aussi porte une barbe]].", t:"cause"},
  {s:"Rémi s'arrête [[à cause du brouillard]].", t:"cause"},
  {s:"[[À cause de la pluie]], le match est annulé.", t:"cause"},
  {s:"Elena est contente [[grâce à ses bonnes notes]].", t:"cause"},
  {s:"Le lapin se cache [[par peur du renard]].", t:"cause"}
];

/* Leçon : Le sujet et le verbe — accords. ▢ = verbe à choisir */
const SV = [
  {s:"Les oies sauvages ▢ en Afrique l'hiver.", a:"migrent", o:["migre","migres"], e:"Qui est-ce qui migre ? <b>Les oies sauvages</b> → 3e personne du pluriel → <b>-ent</b>."},
  {s:"Tu ▢ au volleyball.", a:"joues", o:["joue","jouent"], e:"Avec <b>tu</b>, le verbe se termine par <b>-s</b> : tu joues."},
  {s:"Le chat ▢ avec la souris.", a:"joue", o:["joues","jouent"], e:"Qui est-ce qui joue ? <b>Le chat</b> → 3e personne du singulier → <b>-e</b>."},
  {s:"Les brebis ▢ le bouc.", a:"suivent", o:["suit","suis"], e:"Qui est-ce qui suit ? <b>Les brebis</b> → pluriel → <b>suivent</b>."},
  {s:"Elena et sa cousine ▢ leurs leçons.", a:"révisent", o:["révise","révises"], e:"<b>Elena et sa cousine</b> = elles → pluriel → <b>-ent</b>."},
  {s:"Nous ▢ des champignons.", a:"trouvons", o:["trouvez","trouvent"], e:"Avec <b>nous</b>, le verbe se termine par <b>-ons</b>."},
  {s:"Vous ▢ très bien.", a:"chantez", o:["chantes","chantent"], e:"Avec <b>vous</b>, le verbe se termine par <b>-ez</b>."},
  {s:"Le lapin, les pattes au chaud, ▢ son herbe.", a:"mange", o:["mangent","manges"], e:"Qui est-ce qui mange ? <b>Le lapin</b> (pas « les pattes » !) → singulier."},
  {s:"Au loin, les chiens ▢ très fort.", a:"aboient", o:["aboie","aboies"], e:"Qui est-ce qui aboie ? <b>Les chiens</b> → pluriel → <b>-ent</b>."},
  {s:"Rémi ▢ les yeux.", a:"ouvre", o:["ouvrent","ouvres"], e:"Qui est-ce qui ouvre ? <b>Rémi</b> → il → <b>-e</b>."},
  {s:"Les enfants du village ▢ dans la cour.", a:"courent", o:["court","cours"], e:"Qui est-ce qui court ? <b>Les enfants du village</b> → pluriel. Attention, « du village » n'est pas le sujet !"},
  {s:"Mon frère et moi ▢ au parc.", a:"allons", o:["vont","allez"], e:"<b>Mon frère et moi</b> = <b>nous</b> → nous allons."},
  {s:"Quand il passe, les uns se ▢ le nez.", a:"bouchent", o:["bouche","bouches"], e:"Qui est-ce qui se bouche le nez ? <b>Les uns</b> → pluriel."},
  {s:"Où ▢ les oiseaux en hiver ?", a:"vont", o:["va","vas"], e:"Le sujet est <b>après</b> le verbe : qui est-ce qui va ? <b>Les oiseaux</b> → ils vont."},
  {s:"Dans la prairie ▢ les vaches.", a:"broutent", o:["broute","broutes"], e:"Le sujet est <b>après</b> le verbe : qui est-ce qui broute ? <b>Les vaches</b> → pluriel."},
  {s:"Je ▢ mes devoirs.", a:"finis", o:["finit","fini"], e:"Avec <b>je</b>, finir se termine par <b>-s</b> : je finis."},
  {s:"Les élèves ▢ la dictée.", a:"écrivent", o:["écrit","écris"], e:"Qui est-ce qui écrit ? <b>Les élèves</b> → pluriel → <b>-ent</b>."},
  {s:"Pirouette et toi ▢ des tours de magie.", a:"faites", o:["font","faisons"], e:"<b>Pirouette et toi</b> = <b>vous</b> → vous faites."}
];

const SUJET = [
  {s:"Le maître pose la main sur l'épaule de Rémi.", a:"Le maître", o:["la main","l'épaule","Rémi"], v:"pose"},
  {s:"Dans les bois, les enfants trouvent des champignons.", a:"les enfants", o:["les bois","des champignons","Dans"], v:"trouvent"},
  {s:"Au milieu des aboiements des chiens, Rémi entend un grand bruit.", a:"Rémi", o:["des chiens","un grand bruit","Au milieu"], v:"entend"},
  {s:"Les pattes au chaud sous la fourrure, le lapin mange.", a:"le lapin", o:["Les pattes","la fourrure","au chaud"], v:"mange"},
  {s:"Que cherchent les enfants ?", a:"les enfants", o:["Que","cherchent","rien"], v:"cherchent"},
  {s:"Le chat innocent joue avec la souris.", a:"Le chat innocent", o:["la souris","joue","innocent"], v:"joue"},
  {s:"Devant le troupeau marche le bouc.", a:"le bouc", o:["le troupeau","Devant","marche"], v:"marche"}
];

/* Grand Quiz du Grimoire — leçons 6 à 10 + sujet/verbe */
const QUIZ = [
  {q:"Un angle est formé par…", a:"deux demi-droites qui partent du même point", o:["deux segments parallèles","un cercle et son centre","trois points alignés"], e:"Le point d'où elles partent s'appelle le <b>sommet</b>."},
  {q:"Le point d'où partent les deux demi-droites d'un angle s'appelle…", a:"le sommet", o:["le centre","le côté","le rayon"], e:"C'est le <b>sommet</b> de l'angle."},
  {q:"Un angle plus petit qu'un angle droit est un angle…", a:"aigu", o:["obtus","droit","carré"], e:"Plus petit qu'un angle droit = <b>aigu</b>."},
  {q:"Un angle plus grand qu'un angle droit est un angle…", a:"obtus", o:["aigu","droit","pointu"], e:"Plus grand qu'un angle droit = <b>obtus</b>."},
  {q:"Pour vérifier qu'un angle est droit, j'utilise…", a:"une équerre", o:["un compas","une gomme","un taille-crayon"], e:"Le coin de l'<b>équerre</b> doit se superposer aux 2 traits de l'angle."},
  {q:"Dans l'angle <span class=\"hat\">MON</span>, le sommet est…", a:"O", o:["M","N","on ne peut pas savoir"], e:"La lettre du <b>milieu</b> est toujours le sommet."},
  {q:"Un multiple de 4, c'est un nombre obtenu en…", a:"multipliant 4 par un nombre entier", o:["ajoutant 4 à un nombre","enlevant 4 à un nombre","divisant 4 par 2"], e:"4 × 1 = 4, 4 × 2 = 8, 4 × 3 = 12…"},
  {q:"Quels sont les premiers multiples de 4 ?", a:"4, 8, 12, 16, 20", o:["4, 6, 8, 10, 12","1, 2, 4, 8, 16","4, 14, 24, 34, 44"], e:"Ce sont les résultats de la table de 4."},
  {q:"12 est un multiple de 3 car…", a:"12 ÷ 3 = 4 et il n'y a pas de reste", o:["12 se termine par 2","12 est plus grand que 3","1 + 2 = 3"], e:"Pour vérifier, je fais la <b>division</b> : le reste doit être nul."},
  {q:"Les multiples de 2 se terminent par…", a:"0, 2, 4, 6 ou 8", o:["0 ou 5","1, 3, 5, 7 ou 9","0 seulement"], e:"Les multiples de 2 se terminent par un chiffre <b>pair</b>."},
  {q:"Les multiples de 5 se terminent par…", a:"0 ou 5", o:["0, 2, 4, 6 ou 8","5 seulement","1 ou 5"], e:"5, 10, 15, 20, 25… se terminent par <b>0 ou 5</b>."},
  {q:"Les multiples de 10 se terminent par…", a:"0", o:["5","0 ou 5","1"], e:"10, 20, 30, 40… se terminent par <b>0</b>."},
  {q:"Pour savoir si un nombre est multiple d'un autre, je fais…", a:"une division, et le reste doit être nul", o:["une addition","une soustraction","un dessin"], e:"Exemple : 10 ÷ 3 laisse un reste, donc 10 n'est pas un multiple de 3."},
  {q:"Un polygone est une figure fermée dont les côtés sont…", a:"des segments", o:["des courbes","des cercles","des points"], e:"Un <b>polygone</b> = figure fermée avec des côtés droits (des segments)."},
  {q:"Un quadrilatère a…", a:"4 côtés et 4 sommets", o:["3 côtés et 3 sommets","5 côtés et 5 sommets","4 côtés et 2 sommets"], e:"Quadri = 4."},
  {q:"Une diagonale relie…", a:"2 sommets opposés d'un quadrilatère", o:["2 sommets voisins","le centre et un point du cercle","2 côtés"], e:"La diagonale traverse la figure d'un coin au coin <b>opposé</b>."},
  {q:"Un hexagone a…", a:"6 côtés", o:["5 côtés","8 côtés","7 côtés"], e:"Hexa = 6 (pentagone 5, hexagone 6, octogone 8)."},
  {q:"Un polygone à 8 côtés s'appelle…", a:"un octogone", o:["un hexagone","un pentagone","un quadrilatère"], e:"Octo = 8, comme la pieuvre (octopus) qui a 8 bras !"},
  {q:"Un triangle isocèle a…", a:"deux côtés de même longueur", o:["trois côtés de même longueur","un angle droit","quatre côtés"], e:"Isocèle = <b>2</b> côtés égaux."},
  {q:"Un triangle équilatéral a…", a:"trois côtés de même longueur", o:["deux côtés de même longueur","un angle droit","aucun côté égal"], e:"Équilatéral = <b>3</b> côtés égaux."},
  {q:"Un triangle rectangle a…", a:"un angle droit", o:["quatre angles droits","trois côtés égaux","un angle obtus"], e:"Rectangle → il a un <b>angle droit</b>."},
  {q:"Un carré a…", a:"4 angles droits et 4 côtés de même longueur", o:["4 angles droits seulement","3 côtés de même longueur","4 angles aigus"], e:"Le carré a <b>tout</b> : angles droits ET côtés égaux."},
  {q:"Un losange a…", a:"4 côtés de même longueur", o:["toujours 4 angles droits","3 côtés","2 côtés seulement"], e:"Le losange a 4 côtés égaux, mais pas forcément d'angle droit."},
  {q:"Un rectangle a…", a:"4 angles droits et ses côtés opposés de même longueur", o:["4 côtés de même longueur et aucun angle droit","3 angles droits","5 côtés"], e:"Rectangle = 4 angles droits."},
  {q:"Un cercle est l'ensemble des points situés…", a:"à la même distance du centre", o:["à des distances différentes du centre","sur une ligne droite","à l'intérieur d'un carré"], e:"Tous les points du cercle sont à la <b>même distance</b> du centre."},
  {q:"Un rayon est un segment qui joint…", a:"le centre et un point du cercle", o:["deux points du cercle sans passer par le centre","deux sommets d'un carré","deux angles"], e:"Rayon : du <b>centre</b> jusqu'au <b>cercle</b>."},
  {q:"Combien un cercle a-t-il de rayons ?", a:"une infinité", o:["un seul","deux","quatre"], e:"Il y a une <b>infinité</b> de rayons, et ils ont tous la même longueur."},
  {q:"Le diamètre mesure…", a:"deux fois la longueur du rayon", o:["la moitié du rayon","la même longueur que le rayon","trois fois le rayon"], e:"Diamètre = rayon + rayon."},
  {q:"Un disque, c'est…", a:"le cercle et son intérieur", o:["seulement le bord du cercle","un segment","un polygone"], e:"Le <b>disque</b> est « rempli », le cercle n'est que le bord."},
  {q:"Un complément circonstanciel peut souvent être…", a:"déplacé ou supprimé", o:["jamais déplacé","le sujet de la phrase","toujours au début"], e:"« Dans les bois, j'ai trouvé… » = « J'ai trouvé… dans les bois. »"},
  {q:"Quelle question pose-t-on pour trouver un CC de temps ?", a:"Quand ?", o:["Où ?","Comment ?","Pourquoi ?"], e:"Où ? → lieu · Quand ? → temps · Comment ? → manière · Pourquoi ? → cause."},
  {q:"La question « Pourquoi ? » permet de trouver un CC de…", a:"cause", o:["lieu","temps","manière"], e:"Pourquoi ? → CC de <b>cause</b>."},
  {q:"La question « Comment ? » permet de trouver un CC de…", a:"manière", o:["lieu","temps","cause"], e:"Comment ? → CC de <b>manière</b>."},
  {q:"Le verbe s'accorde avec…", a:"son sujet", o:["le complément","le dernier mot de la phrase","le titre"], e:"Les terminaisons changent selon la <b>personne</b> du sujet."},
  {q:"Pour retrouver le sujet, je demande…", a:"« Qui est-ce qui … ? »", o:["« Où ? »","« Quand ? »","« Combien ? »"], e:"Puis je complète : « C'est … qui … »."},
  {q:"Pour retrouver le verbe conjugué, je peux…", a:"mettre la phrase à la forme négative (ne… pas)", o:["chercher le mot le plus long","prendre le premier mot","compter les syllabes"], e:"Le verbe se met entre <b>ne</b> et <b>pas</b> : Il <b>ne</b> court <b>pas</b>."}
];
