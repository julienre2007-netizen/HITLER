// Contenu de l'appli. Mots : anglais | français | exemple | traduction de l'exemple. Dix mots par niveau, trois niveaux par pack.
const PACKS = {
  cla: { fr: 'Anglais classique', en: 'Everyday English', c: '#2b4bff', k: '#ffffff', t: ['Entre collègues', 'Voyage et logement', 'Travail et opinions'] },
  pom: { fr: 'Pompier', en: 'Firefighter', c: '#e3201b', k: '#ffffff', t: ['Au feu', 'Secours à personne', 'Intervention complète'] },
  off: { fr: 'Offshore', en: 'Offshore', c: '#00c4b0', k: '#0b1038', t: ['Arrivée à bord', 'Sécurité sur le pont', 'Forage et opérations'] },
  out: { fr: 'Outils et chantier', en: 'Tools and site work', c: '#ffcc00', k: '#0b1038', t: ['La caisse à outils', 'Sur le chantier', 'Pannes et réparations'] },
  mer: { fr: 'Mer et météo', en: 'Sea and weather', c: '#0f2f8f', k: '#ffffff', t: ['Sur le bateau', 'Vent et houle', 'Détresse en mer'] },
  pas: { fr: 'Moto, drone, atelier', en: 'Bikes, drones, workshop', c: '#ff4f9a', k: '#0b1038', t: ['Sur la route', 'Drones et vol', 'Soudure et impression 3D'] }
};

const WORDS = {
cla1: `shift|le poste, la garde|My shift starts at seven.|Mon poste commence à sept heures.
colleague|un collègue|My colleague is from Scotland.|Mon collègue vient d'Écosse.
canteen|la cantine|Let's meet at the canteen.|On se retrouve à la cantine.
break|la pause|Let's take a short break.|Faisons une petite pause.
tired|fatigué|I'm tired after the night shift.|Je suis fatigué après la garde de nuit.
to be late|être en retard|Sorry, I don't want to be late.|Désolé, je ne veux pas être en retard.
joke|une blague|I didn't understand your joke.|Je n'ai pas compris ta blague.
busy|occupé|Are you busy right now?|Tu es occupé, là ?
weekend off|un week-end de repos|I have a weekend off next month.|J'ai un week-end de repos le mois prochain.
to share|partager|We share a small room.|On partage une petite chambre.`,
cla2: `luggage|les bagages|Where can I leave my luggage?|Où puis-je laisser mes bagages ?
flight|un vol|My flight was delayed again.|Mon vol a encore été retardé.
to book|réserver|I'd like to book a room.|J'aimerais réserver une chambre.
receipt|un reçu|Could I have a receipt, please?|Je peux avoir un reçu, s'il vous plaît ?
to pick up|venir chercher|Can you pick me up at the airport?|Tu peux venir me chercher à l'aéroport ?
key card|la carte de la chambre|My key card doesn't work.|Ma carte de chambre ne marche pas.
rent|le loyer|The rent includes electricity.|Le loyer comprend l'électricité.
nearby|à proximité|Is there a supermarket nearby?|Il y a un supermarché à proximité ?
to miss|rater|I don't want to miss the bus.|Je ne veux pas rater le bus.
crowded|bondé|The train was really crowded.|Le train était vraiment bondé.`,
cla3: `to improve|s'améliorer, améliorer|I want to improve my English.|Je veux améliorer mon anglais.
skill|une compétence|Teamwork is an important skill.|Le travail d'équipe est une compétence importante.
wage|le salaire|The wage depends on experience.|Le salaire dépend de l'expérience.
deadline|la date limite|The deadline is on Friday.|La date limite est vendredi.
to apply for|postuler à|I'd like to apply for this job.|J'aimerais postuler à ce poste.
reliable|fiable|We need reliable people.|Il nous faut des gens fiables.
to agree|être d'accord|I agree with your plan.|Je suis d'accord avec ton plan.
however|cependant|However, there is one problem.|Cependant, il y a un problème.
available|disponible|I'm available from January.|Je suis disponible à partir de janvier.
to deal with|gérer, s'occuper de|I can deal with stress.|Je sais gérer le stress.`,
pom1: `hose|le tuyau|Roll out the hose, quickly!|Déroule le tuyau, vite !
nozzle|la lance|Keep the nozzle pointed at the fire.|Garde la lance pointée vers le feu.
ladder|une échelle|Put the ladder against the wall.|Mets l'échelle contre le mur.
fire engine|le fourgon incendie|The fire engine is on its way.|Le fourgon est en route.
smoke|la fumée|Stay low, under the smoke.|Reste en bas, sous la fumée.
helmet|le casque|Never take off your helmet.|N'enlève jamais ton casque.
gloves|les gants|Put on your gloves first.|Mets d'abord tes gants.
to rescue|secourir|We must rescue two people.|Nous devons secourir deux personnes.
fire station|la caserne|I live near the fire station.|J'habite près de la caserne.
emergency exit|la sortie de secours|The emergency exit is blocked.|La sortie de secours est bloquée.`,
pom2: `casualty|une victime, un blessé|The casualty is conscious.|La victime est consciente.
to breathe|respirer|Try to breathe slowly.|Essayez de respirer lentement.
bleeding|un saignement|We need to stop the bleeding.|Il faut arrêter le saignement.
chest pain|une douleur à la poitrine|He has had chest pain since noon.|Il a une douleur à la poitrine depuis midi.
stretcher|un brancard|Bring the stretcher over here.|Apportez le brancard par ici.
pulse|le pouls|I can feel a weak pulse.|Je sens un pouls faible.
broken arm|un bras cassé|She may have a broken arm.|Elle a peut-être un bras cassé.
dizzy|pris de vertiges|Do you feel dizzy?|Est-ce que vous avez des vertiges ?
burn|une brûlure|Cool the burn with water.|Refroidissez la brûlure avec de l'eau.
to faint|s'évanouir|Did he faint before he fell?|S'est-il évanoui avant de tomber ?`,
pom3: `breathing apparatus|l'appareil respiratoire|Check your breathing apparatus before you go in.|Vérifie ton appareil respiratoire avant d'entrer.
to evacuate|évacuer|We had to evacuate the building.|Nous avons dû évacuer le bâtiment.
seat of the fire|le foyer de l'incendie|The seat of the fire is in the basement.|Le foyer est au sous-sol.
gas leak|une fuite de gaz|There is a gas leak in the kitchen.|Il y a une fuite de gaz dans la cuisine.
unresponsive|qui ne réagit pas|The patient is unresponsive.|Le patient ne réagit pas.
to collapse|s'effondrer|The roof could collapse.|Le toit pourrait s'effondrer.
trapped|coincé, piégé|The driver is trapped in the car.|Le conducteur est coincé dans la voiture.
to search|fouiller|We need to search the first floor.|Il faut fouiller le premier étage.
to spread|se propager|Don't let the fire spread.|Ne laisse pas le feu se propager.
under control|maîtrisé|The fire is under control.|Le feu est maîtrisé.`,
off1: `rig|la plateforme de forage|The rig is two hours from the coast.|La plateforme est à deux heures de la côte.
crew|l'équipe, l'équipage|The new crew arrives on Tuesday.|La nouvelle équipe arrive mardi.
helideck|l'héliport de la plateforme|Wait next to the helideck.|Attends à côté de l'héliport.
cabin|la cabine|Your cabin is on level two.|Ta cabine est au niveau deux.
hard hat|le casque de chantier|Wear your hard hat on deck.|Porte ton casque sur le pont.
safety boots|les chaussures de sécurité|My safety boots are too small.|Mes chaussures de sécurité sont trop petites.
muster point|le point de rassemblement|Go to your muster point now.|Va à ton point de rassemblement maintenant.
supervisor|le responsable|Ask your supervisor first.|Demande d'abord à ton responsable.
handover|la relève|The handover takes ten minutes.|La relève dure dix minutes.
rotation|la rotation|I work a four-week rotation.|Je travaille en rotation de quatre semaines.`,
off2: `hazard|un danger|Report every hazard you see.|Signale chaque danger que tu vois.
work permit|le permis de travail|You can't start without a work permit.|Tu ne peux pas commencer sans permis de travail.
crane|la grue|The crane is moving a container.|La grue déplace un conteneur.
to lift|lever|We can't lift in this wind.|On ne peut pas lever avec ce vent.
load|la charge|Never walk under a load.|Ne marche jamais sous une charge.
harness|le harnais|Clip your harness to the line.|Accroche ton harnais à la ligne.
slippery|glissant|Careful, the deck is slippery.|Attention, le pont est glissant.
drill|un exercice|This is only a fire drill.|Ce n'est qu'un exercice incendie.
lifeboat|le canot de sauvetage|Your lifeboat is number three.|Ton canot est le numéro trois.
near miss|un presque accident|We had a near miss this morning.|On a eu un presque accident ce matin.`,
off3: `drill pipe|une tige de forage|Stack the drill pipe over there.|Empile les tiges de forage là-bas.
wellhead|la tête de puits|The wellhead pressure is stable.|La pression à la tête de puits est stable.
valve|une vanne|Close the valve slowly.|Ferme la vanne lentement.
pressure drop|une chute de pression|We noticed a pressure drop.|Nous avons remarqué une chute de pression.
to monitor|surveiller|You have to monitor the gauge.|Tu dois surveiller le manomètre.
crude oil|le pétrole brut|The tank is full of crude oil.|La cuve est pleine de pétrole brut.
to shut down|arrêter|We had to shut down the pump.|On a dû arrêter la pompe.
spill|un déversement|Report any oil spill immediately.|Signale tout déversement de pétrole immédiatement.
maintenance|l'entretien|The crane is down for maintenance.|La grue est arrêtée pour entretien.
blowout|une éruption de puits|This equipment prevents a blowout.|Cet équipement empêche une éruption.`,
out1: `hammer|un marteau|Pass me the hammer, please.|Passe-moi le marteau, s'il te plaît.
screwdriver|un tournevis|I need a flat screwdriver.|J'ai besoin d'un tournevis plat.
spanner|une clé (de serrage)|This spanner is too big.|Cette clé est trop grande.
nail|un clou|The nail is bent.|Le clou est tordu.
screw|une vis|One screw is missing.|Il manque une vis.
drill bit|un foret|The drill bit is broken.|Le foret est cassé.
saw|une scie|Use the saw to cut the wood.|Utilise la scie pour couper le bois.
tape measure|un mètre ruban|Where is the tape measure?|Où est le mètre ruban ?
pliers|une pince|Hold the wire with the pliers.|Tiens le fil avec la pince.
bolt|un boulon|Tighten the bolt a little more.|Serre encore un peu le boulon.`,
out2: `concrete|le béton|The concrete is still wet.|Le béton est encore frais.
scaffolding|l'échafaudage|Don't climb the scaffolding alone.|Ne monte pas seul sur l'échafaudage.
wheelbarrow|une brouette|Fill the wheelbarrow with sand.|Remplis la brouette de sable.
shovel|une pelle|Grab a shovel and help us.|Prends une pelle et aide-nous.
brick|une brique|We need one more brick here.|Il nous faut encore une brique ici.
to dig|creuser|We have to dig a deeper hole.|Il faut creuser un trou plus profond.
level|droit, de niveau|Is this wall level?|Ce mur est-il de niveau ?
ear protection|la protection auditive|Wear your ear protection here.|Porte ta protection auditive ici.
rebar|le fer à béton|Tie the rebar with wire.|Attache le fer à béton avec du fil.
to pour|couler, verser|We will pour the slab tomorrow.|On coulera la dalle demain.`,
out3: `leak|une fuite|There's a leak under the pump.|Il y a une fuite sous la pompe.
to stall|caler|The engine stalls when it's cold.|Le moteur cale quand il est froid.
worn out|usé|The belt is completely worn out.|La courroie est complètement usée.
to replace|remplacer|You should replace the filter.|Tu devrais remplacer le filtre.
fuse|un fusible|I think the fuse has blown.|Je crois que le fusible a sauté.
loose|desserré|One of the cables is loose.|Un des câbles est desserré.
rust|la rouille|There is rust on the chain.|Il y a de la rouille sur la chaîne.
to tighten|serrer|Don't forget to tighten the nuts.|N'oublie pas de serrer les écrous.
spare part|une pièce de rechange|We're waiting for a spare part.|On attend une pièce de rechange.
to overheat|surchauffer|The motor may overheat.|Le moteur risque de surchauffer.`,
mer1: `bow|la proue, l'avant|He is standing at the bow.|Il est debout à la proue.
stern|la poupe, l'arrière|Tie the rope at the stern.|Attache le cordage à la poupe.
port|bâbord|There's a boat on the port side.|Il y a un bateau à bâbord.
starboard|tribord|Turn to starboard now.|Vire à tribord maintenant.
anchor|une ancre|Drop the anchor here.|Jette l'ancre ici.
deck|le pont|Everybody on deck!|Tout le monde sur le pont !
rope|un cordage|This rope is too short.|Ce cordage est trop court.
life jacket|un gilet de sauvetage|Put your life jacket on.|Mets ton gilet de sauvetage.
harbour|le port|We left the harbour at dawn.|On a quitté le port à l'aube.
aboard|à bord|Welcome aboard!|Bienvenue à bord !`,
mer2: `gale|un coup de vent|A gale is coming from the west.|Un coup de vent arrive de l'ouest.
swell|la houle|The swell is two metres high.|La houle fait deux mètres.
tide|la marée|We have to wait for high tide.|Il faut attendre la marée haute.
fog|le brouillard|The fog is getting thicker.|Le brouillard s'épaissit.
forecast|les prévisions|Have you checked the forecast?|Tu as regardé les prévisions ?
gust|une rafale|A strong gust hit the boat.|Une forte rafale a frappé le bateau.
rough sea|une mer agitée|We can't leave in a rough sea.|On ne peut pas partir par mer agitée.
visibility|la visibilité|Visibility is very poor today.|La visibilité est très mauvaise aujourd'hui.
to drop|baisser|The temperature will drop tonight.|La température va baisser cette nuit.
calm|calme|The sea is calm this morning.|La mer est calme ce matin.`,
mer3: `man overboard|un homme à la mer|Man overboard, starboard side!|Homme à la mer, côté tribord !
distress call|un appel de détresse|We received a distress call.|Nous avons reçu un appel de détresse.
to drift|dériver|The boat began to drift.|Le bateau a commencé à dériver.
to sink|couler|The ship is going to sink.|Le navire va couler.
coastguard|les garde-côtes|Call the coastguard on channel 16.|Appelle les garde-côtes sur le canal 16.
lifebuoy|une bouée de sauvetage|Throw him the lifebuoy!|Lance-lui la bouée !
flare|une fusée de détresse|They fired a red flare.|Ils ont tiré une fusée rouge.
to tow|remorquer|We will tow you to the harbour.|On va vous remorquer jusqu'au port.
position|la position|Give me your exact position.|Donnez-moi votre position exacte.
to run aground|s'échouer|They were afraid to run aground.|Ils avaient peur de s'échouer.`,
pas1: `motorbike|une moto|I ride my motorbike to work.|Je vais au travail à moto.
throttle|l'accélérateur|Open the throttle gently.|Ouvre les gaz en douceur.
brake|le frein|The front brake is too soft.|Le frein avant est trop mou.
exhaust|l'échappement|I changed the exhaust myself.|J'ai changé l'échappement moi-même.
gear|la vitesse|Change into second gear.|Passe la deuxième vitesse.
clutch|l'embrayage|Release the clutch slowly.|Relâche l'embrayage doucement.
tyre|un pneu|The rear tyre is flat.|Le pneu arrière est à plat.
to lean|se pencher|You have to lean in the corner.|Il faut se pencher dans le virage.
fuel|le carburant|We are low on fuel.|On n'a presque plus de carburant.
speed limit|la limitation de vitesse|What is the speed limit here?|Quelle est la limitation de vitesse ici ?`,
pas2: `to take off|décoller|The drone can take off by hand.|Le drone peut décoller à la main.
to land|atterrir|Land it before the battery dies.|Fais-le atterrir avant que la batterie lâche.
battery life|l'autonomie|The battery life is about twenty minutes.|L'autonomie est d'environ vingt minutes.
propeller|une hélice|One propeller is damaged.|Une hélice est abîmée.
wing|une aile|The wing is made of foam.|L'aile est en mousse.
to glide|planer|It can glide for one kilometre.|Il peut planer sur un kilomètre.
remote control|la télécommande|Charge the remote control too.|Charge aussi la télécommande.
range|la portée|The range is limited in town.|La portée est limitée en ville.
to crash|s'écraser|I don't want to crash it.|Je ne veux pas l'écraser.
no-fly zone|une zone interdite de vol|The airport is a no-fly zone.|L'aéroport est une zone interdite de vol.`,
pas3: `to weld|souder|I'm learning to weld steel.|J'apprends à souder l'acier.
steel|l'acier|This frame is made of steel.|Ce cadre est en acier.
welding mask|un masque de soudure|Never weld without a welding mask.|Ne soude jamais sans masque.
layer|une couche|The first layer doesn't stick.|La première couche n'adhère pas.
heated bed|le plateau chauffant|Clean the heated bed first.|Nettoie d'abord le plateau chauffant.
to melt|fondre|The plastic starts to melt.|Le plastique commence à fondre.
strong|solide|Is this part strong enough?|Cette pièce est-elle assez solide ?
sharp|tranchant|Careful, the edge is sharp.|Attention, le bord est tranchant.
to sand|poncer|You need to sand the wood.|Il faut poncer le bois.
glue|la colle|Wait until the glue is dry.|Attends que la colle soit sèche.`
};

// catégorie | difficulté | packs | question | bonne réponse | piège 1 | piège 2 | explication
const EXTRA = `fa|35||« Actually, I'm French. » Actually veut dire…|en fait|actuellement|activement|Actuellement se dit currently ou right now.
fa|45||« She is very sensible. » Sensible veut dire…|raisonnable|sensible|sensationnelle|Une personne sensible, c'est sensitive.
fa|40||« I eventually found it. » Eventually veut dire…|finalement|éventuellement|rapidement|Éventuellement se dit possibly ou maybe.
fa|30||A library, c'est…|une bibliothèque|une librairie|un libraire|Une librairie, c'est a bookshop.
fa|40|pom|« He was injured. » Injured veut dire…|blessé|injurié|injuste|Injurier quelqu'un, c'est to insult someone.
fa|45||« I attended the briefing. » Attended veut dire…|j'ai assisté à|j'ai attendu|j'ai tendu|Attendre, c'est to wait for.
fa|50|off|« There's a slight delay. » A delay, c'est…|un retard|un délai de livraison|une date limite|Le délai à respecter, c'est a deadline.
fa|35||My location, c'est…|l'endroit où je suis|ma location de voiture|mon loyer|Une location, c'est a rental.
fa|50|cla|« He's very sympathetic. » Sympathetic veut dire…|compatissant|sympa|pathétique|Sympa se dit nice ou friendly.
fa|40||To pass an exam, c'est…|réussir un examen|passer un examen|repasser un examen|Passer un examen, c'est to take an exam.
pv|30|pom|To put out a fire, c'est…|éteindre un feu|allumer un feu|fuir un feu|On dit aussi to extinguish, plus formel.
pv|40|off,out|To shut down a machine, c'est…|arrêter une machine|secouer une machine|démarrer une machine|Le contraire : to start up.
pv|45|pom,off|« Back me up! » veut dire…|Couvre-moi, aide-moi !|Recule !|Rappelle-moi !|Back up peut aussi vouloir dire reculer, mais ici le me change tout.
pv|40|out|« The truck broke down. » Le camion…|est tombé en panne|s'est cassé en deux|a freiné|A breakdown, c'est une panne.
pv|45||« We've run out of water. »|On n'a plus d'eau.|On a couru chercher de l'eau.|L'eau s'écoule.|To run out of : ne plus avoir de.
pv|35||« Hold on! » veut dire…|Attends ! ou Tiens bon !|Lâche !|Avance !|Au téléphone, hold on = ne quittez pas.
pv|50|off|To carry out an inspection, c'est…|effectuer une inspection|annuler une inspection|rater une inspection|Très courant dans les consignes de travail.
pv|55|off,cla|« The meeting was called off. » La réunion est…|annulée|avancée|commencée|Reporter, c'est to put off.
pv|35|pom,mer|« Look out! » veut dire…|Attention !|Regarde dehors !|Cherche !|Même sens que Watch out!
pv|50|out,pas|To set up a machine, c'est…|l'installer, la régler|la jeter|la nettoyer|The set-up, c'est l'installation.
sg|35|off,out|PPE, c'est…|l'équipement de protection (EPI)|le permis de travail|le poste de pilotage|Personal Protective Equipment.
sg|40|pom,off|SCBA, c'est…|l'appareil respiratoire isolant (ARI)|le brancard|le canal radio|Self-Contained Breathing Apparatus.
sg|45|off|H2S, c'est…|un gaz très toxique|de l'eau salée|un type de casque|Le sulfure d'hydrogène. Il sent l'œuf pourri, mais à forte dose on ne sent plus rien.
sg|45|off|POB, c'est…|le nombre de personnes à bord|le poste de secours|la pression du puits|Persons On Board.
sg|50|off,out|LOTO, c'est…|la consignation d'une machine|un jeu du dimanche|le chargement|Lockout/Tagout : on coupe l'énergie, on verrouille, on étiquette.
sg|40|mer,off|MOB, c'est…|un homme à la mer|un moteur en panne|un bulletin météo|Man Over Board.
sg|35||ETA, c'est…|l'heure d'arrivée prévue|l'heure de départ|l'état du véhicule|Estimated Time of Arrival.
sg|35|pom|CPR, c'est…|la réanimation cardio-pulmonaire|une radio du poumon|un certificat|Cardiopulmonary Resuscitation : le massage cardiaque.
sg|40|pom|AED, c'est…|un défibrillateur|une ambulance|un antidouleur|Automated External Defibrillator, le DAE.
sg|60|off|BOP, c'est…|le bloc qui empêche l'éruption du puits|le chef de pont|la barge|Blowout Preventer.
un|35||One foot, c'est environ…|30 cm|50 cm|1 mètre|1 pied = 30,48 cm.
un|35|out|One inch, c'est environ…|2,5 cm|1 cm|5 cm|1 pouce = 2,54 cm.
un|50|off,pom,out|100 psi, c'est environ…|7 bars|1 bar|70 bars|14,5 psi font 1 bar.
un|50|pas,off|Un gallon américain, c'est environ…|3,8 litres|1 litre|10 litres|Le gallon britannique fait 4,5 litres.
un|45|mer|One knot, c'est environ…|1,85 km/h|1 km/h|5 km/h|1 nœud = 1 mille marin par heure.
un|40||One pound (lb), c'est environ…|450 grammes|1 kilo|100 grammes|1 livre = 0,454 kg.
un|50|off|Un baril de pétrole, c'est environ…|159 litres|50 litres|500 litres|42 gallons américains.
un|45|pom|212 °F, c'est…|100 °C|50 °C|212 °C|L'eau bout à 212 °F et gèle à 32 °F.
un|40||Il mesure « six foot », soit environ…|1,83 m|1,60 m|2,10 m|Six foot, ou six feet : 6 × 30,48 cm.
un|45|pas|60 mph, c'est environ…|97 km/h|60 km/h|130 km/h|1 mile = 1,609 km.
id|40||« It's a piece of cake. »|C'est très facile.|C'est l'heure du goûter.|C'est à partager.|L'équivalent de « c'est du gâteau ».
id|45|cla,off|« Let's call it a day. »|On s'arrête là pour aujourd'hui.|On rappelle demain.|Quelle belle journée !|Se dit en fin de travail.
id|50||« I'm under the weather. »|Je ne me sens pas bien.|Je suis sous la pluie.|J'ai froid.|Plus léger que I'm sick.
id|50|cla|« Break a leg! »|Bonne chance !|Dégage !|Fais attention !|Vient du théâtre. À éviter avec une vraie victime.
id|45||« It costs an arm and a leg. »|Ça coûte très cher.|C'est dangereux.|C'est un accident.|Comme « coûter les yeux de la tête ».
id|55|off|« We're on the same page. »|On est d'accord.|On lit le même livre.|On est en retard.|Très courant en briefing.
id|50||« Better safe than sorry. »|Mieux vaut prévenir que guérir.|Désolé pour la sécurité.|Tout va bien.|La phrase préférée des responsables sécurité.
id|45||« Give me a hand. »|Donne-moi un coup de main.|Serre-moi la main.|Lâche-moi.|Même image qu'en français.
to|40|cla,off|À ton chef, pour refuser poliment :|I'm afraid I can't do that today.|No way, mate.|Nope.|I'm afraid adoucit un refus. Rien à voir avec la peur.
to|40|cla|À un pote, pour demander si ça va :|You all right, mate?|How do you do, sir?|I trust you are well.|En Grande-Bretagne, on répond juste « Yeah, you? ».
to|50|cla,off|Dans un mail à un recruteur :|I look forward to hearing from you.|Get back to me quick.|Ping me, yeah?|Look forward to est suivi du verbe en -ing.
to|45|off|À ton chef, pour demander de l'aide :|Could you show me how this works?|Show me this.|What's this thing?|Could you rend la demande polie.
to|40|cla|À un pote, pour dire merci :|Cheers!|I am most grateful.|Yours sincerely.|Cheers veut dire merci, salut ou santé.
or|30|pom,off|Tu veux que tout le monde s'écarte. Tu cries :|Stand clear!|Stand up!|Stand by!|Stand by veut dire « tiens-toi prêt ».
or|35|pom,off,out|Tu veux qu'on arrête tout, immédiatement :|All stop!|All right!|All set!|All set veut dire « tout est prêt ».
or|35|pom|Tu veux que l'équipe sorte tout de suite :|Everybody out, now!|Everybody in, now!|Everybody down!|Everybody down : tout le monde à terre.
or|40|pom|Tu demandes l'eau :|Water on!|Water off!|Watch out!|Water off pour couper.
or|35|off,mer|Tu veux qu'on tienne le cordage :|Hold the line!|Cut the line!|Drop the line!|Drop : lâcher.
or|45|off,out|Au grutier : « Descends lentement ! »|Lower it slowly!|Raise it slowly!|Swing it slowly!|Raise : monter. Swing : faire pivoter.
rp|25||Tu n'as pas entendu. Tu dis :|Sorry, could you say that again?|What do you want?|I don't hear nothing.|Évite What? tout seul, ça sonne sec.
rp|35||Il parle trop vite. Tu dis :|Could you speak more slowly, please?|You speak bad.|Stop to speak.|Slowly est l'adverbe de slow.
rp|45|off,pom|Tu veux vérifier l'ordre. Tu dis :|So you want me to close valve two, right?|Valve two, whatever.|I close, you close?|Redire l'ordre avec ses mots, c'est la meilleure vérification.
rp|40||Tu ne connais pas un mot. Tu dis :|What does that mean?|What means that?|What that mean?|Une question au présent prend do ou does.
rp|45|off|À la radio, tu n'as pas tout reçu. Tu dis :|Say again, over.|Repeat, over.|Pardon, over.|À la radio on évite repeat, réservé aux militaires pour relancer un tir.
gr|15||My brother ___ in Marseille.|lives|live|living|Avec he, she ou it, le verbe prend un -s au présent.
gr|20||___ you speak English?|Do|Are|Does|Do avec I, you, we, they. Does avec he, she, it.
gr|25||I'm here ___ you.|to help|for help|for to help|Pour + verbe se dit to + verbe.
gr|30||We ___ a new pump last week.|bought|buy|have bought|Last week est fini : prétérit. Buy est irrégulier.
gr|30||Look, the crew ___ now.|is arriving|arrives|arrive|Now : action en cours, donc be + -ing.
gr|35||This rope is ___ than that one.|longer|more long|longest|Adjectif court : on ajoute -er.
gr|38||I ___ here since Monday.|have been|am|was|Since + action qui dure encore : present perfect.
gr|40||You ___ smoke here. It's forbidden.|mustn't|don't have to|needn't|Don't have to = tu n'es pas obligé. Mustn't = interdit.
gr|42||There isn't ___ water left.|much|many|a few|Water est indénombrable : much. Many avec un pluriel.
gr|45||If the alarm ___, go to the muster point.|rings|will ring|would ring|Après if, pas de will quand c'est une vraie possibilité.
gr|48||The valve ___ every month.|is checked|checks|is checking|La vanne subit l'action : passif, be + participe passé.
gr|50||I'm used to ___ at night.|working|work|worked|Be used to + -ing : avoir l'habitude de.
gr|52||He asked me where ___.|the exit was|was the exit|is the exit|Question indirecte : on garde l'ordre sujet puis verbe.
gr|55||If I ___ you, I would call the supervisor.|were|am|would be|Hypothèse irréelle : prétérit, et were à toutes les personnes.
gr|60||The report must be finished ___ Friday.|by|until|since|By = au plus tard. Until = jusqu'à, en continu.
gr|62||___ the bad weather, the helicopter landed.|Despite|Although|However|Despite + nom. Although + phrase complète.
gr|66||She suggested ___ the inspection.|postponing|to postpone|postpone|Suggest est suivi du verbe en -ing.
gr|70||By the time we arrived, the fire ___ out.|had gone|has gone|went|Une action avant une autre dans le passé : past perfect.
gr|74||Hardly ___ started when the alarm rang.|had we|we had|did we|Après hardly en tête de phrase, on inverse.
gr|78||The equipment needs ___ before the shift.|checking|to check|check|Need + -ing : la chose a besoin d'être vérifiée.`;

// type | packs | message | question | bonne réponse | piège | piège
const RADIO = `Radio|off|Deck crew, this is control. Crane lift suspended. Stand clear of the starboard side. Read back, over.|De quel côté faut-il s'écarter ?|Tribord|Bâbord|La poupe
Radio|off|All stations, helicopter arriving in fifteen minutes. Clear the helideck. Out.|Que faut-il faire ?|Dégager l'héliport|Monter dans l'hélicoptère|Attendre quinze minutes dehors
Radio|pom|Team two, search the second floor. One child is still missing. Over.|Qui cherche-t-on ?|Un enfant|Deux adultes|L'équipe deux
Radio|pom|Command to team one. Your air is low. Come out now and change cylinders. Over.|Pourquoi l'équipe doit-elle sortir ?|Elle manque d'air|Le feu est éteint|Le toit s'effondre
Radio|mer|Mayday, mayday, mayday. This is sailing vessel Blue Gannet. We are taking on water. Four persons on board. Over.|Combien de personnes sont à bord ?|Quatre|Trois|Quatorze
Radio|mer,off|Man overboard, port side. Launch the rescue boat. This is not a drill.|Que se passe-t-il ?|Un homme est tombé à la mer|C'est un exercice|Un bateau s'approche
Météo|mer,off|Wind south-westerly, thirty-five knots, increasing to forty-five by midnight. All crane work will stop at eighteen hundred hours.|À quelle heure la grue s'arrête-t-elle ?|18 h|Minuit|16 h
Météo|mer|Fog patches at first, visibility poor, becoming good later. Sea state calm.|Comment est la visibilité au début ?|Mauvaise|Bonne|Excellente
Météo|mer,off|Swell three metres from the north-west, decreasing tomorrow morning. Transfers by boat are cancelled today.|Quand la houle va-t-elle baisser ?|Demain matin|Ce soir|Dans trois jours
Consigne|off|Attention all personnel. Gas alarm in module four. Move upwind and go to your muster point immediately.|Dans quelle direction partir ?|Face au vent|Dans le sens du vent|Vers le module quatre
Consigne|off,out|Before you start, isolate the pump, lock it out and try to start it to be sure it is dead.|Que faire juste après avoir verrouillé ?|Essayer de la démarrer|L'ouvrir|Appeler la grue
Consigne|out|Two people are needed to move this. Bend your knees and keep your back straight.|Combien faut-il être ?|Deux|Trois|Un seul
Appel|pom|Please hurry, there's smoke coming from my neighbour's flat, on the third floor. Number nineteen, Mill Lane.|Quelle est l'adresse ?|19 Mill Lane|90 Mill Lane|3 Mill Lane
Appel|pom|My husband has collapsed in the garden. He's sixty-two. He's breathing but he won't wake up.|Dans quel état est la victime ?|Il respire mais ne se réveille pas|Il ne respire plus|Il est conscient
Appel|pom,cla|There's been a crash on the A forty, just after the bridge. Two cars. One woman is trapped.|Où est l'accident ?|Juste après le pont|Sur le pont|Avant le pont`;

const NATO = ['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett','Kilo','Lima','Mike','November','Oscar','Papa','Quebec','Romeo','Sierra','Tango','Uniform','Victor','Whiskey','X-ray','Yankee','Zulu'];
const DIG = ['zero','one','two','three','four','five','six','seven','eight','nine'];

// Personnages : ils tournent, jamais toujours les mêmes
const CAST = [
  { n: 'Callum', f: 'from Aberdeen, Scotland', of: 'Aberdeen, Écosse', m: 'gruff but fair, dry humour', v: 'buttery', a: 'en-GB', l: { s: '#f0b894', h: '#b4451d', st: 1, b: 1, c: '#2b4bff' } },
  { n: 'Maribel', f: 'from Houston, Texas', of: 'Houston, Texas', m: 'warm, talkative', v: 'airy', a: 'en-US', l: { s: '#c98a5e', h: '#2a1a14', st: 3, b: 0, c: '#ff4f9a' } },
  { n: 'Chidi', f: 'from Port Harcourt, Nigeria', of: 'Port Harcourt, Nigeria', m: 'cheerful, precise', v: 'rounded', a: 'en-NG', l: { s: '#6b3f24', h: '#15100d', st: 1, b: 0, c: '#ffcc00' } },
  { n: 'Priya', f: 'from Mumbai, India', of: 'Mumbai, Inde', m: 'calm, very organised', v: 'glassy', a: 'en-IN', l: { s: '#a86a42', h: '#17110f', st: 2, b: 0, c: '#00c4b0' } },
  { n: 'Siobhan', f: 'from Cork, Ireland', of: 'Cork, Irlande', m: 'quick, funny, direct', v: 'airy', a: 'en-IE', l: { s: '#f7cdb0', h: '#d9531e', st: 3, b: 0, c: '#0f2f8f' } },
  { n: 'Dale', f: 'from Louisiana, USA', of: 'Louisiane, États-Unis', m: 'relaxed, tells stories', v: 'buttery', a: 'en-US', l: { s: '#e8a883', h: '#8b8f9c', st: 1, b: 1, c: '#e3201b' } },
  { n: 'Ingrid', f: 'from Bergen, Norway', of: 'Bergen, Norvège', m: 'quiet, exact, speaks clearly', v: 'glassy', a: 'en-GB', l: { s: '#f9d6bd', h: '#f0c44c', st: 2, b: 0, c: '#ff7a1a' } },
  { n: 'Marcus', f: 'from south London', of: 'Londres', m: 'energetic, uses London slang lightly', v: 'rounded', a: 'en-GB', l: { s: '#7d4a2b', h: '#0f0c0b', st: 1, b: 1, c: '#00c4b0' } },
  { n: 'Grace', f: 'from Perth, Australia', of: 'Perth, Australie', m: 'laid-back, encouraging', v: 'airy', a: 'en-AU', l: { s: '#f2c3a0', h: '#5a3417', st: 3, b: 0, c: '#ffcc00' } },
  { n: 'Tomasz', f: 'from Gdansk, Poland', of: 'Gdansk, Pologne', m: 'serious at first, kind underneath', v: 'buttery', a: 'en-GB', l: { s: '#f3c5a6', h: '#6b5138', st: 1, b: 0, c: '#2b4bff' } }
];

// p : pack, g : coiffe, role en anglais pour l'IA
const TALKS = [
  { id: 'acc', p: 'pom', g: '', t: 'Accident de la route', c: 'Une conductrice ou un conducteur anglophone est coincé dans sa voiture. Rassure, trouve où ça fait mal.', r: 'a driver trapped in a car after a road accident, scared, with leg pain; the learner is a firefighter', o: ['Te présenter et rassurer', 'Demander où ça fait mal', 'Expliquer ce que vous allez faire'] },
  { id: 'app', p: 'pom', g: '', t: "Appel d'urgence", c: "Quelqu'un panique au téléphone. À toi d'obtenir les informations.", r: 'a panicking caller whose relative has just collapsed at home; invent an address, an age and symptoms, and give them only when asked; the learner is the emergency call handler', o: ["Obtenir l'adresse", 'Savoir si la victime respire', 'Demander son âge', "Dire que les secours arrivent"] },
  { id: 'bil', p: 'pom', g: 'casque', t: 'Passer un bilan au médecin', c: "Tu transmets l'état de ta victime à un médecin anglophone. Invente le cas ou décris une intervention.", r: 'an emergency doctor taking a handover from the learner, a first responder; asks for missing facts one at a time', o: ["Donner l'âge et ce qui s'est passé", "Décrire l'état de conscience et la respiration", 'Dire ce que tu as déjà fait'] },
  { id: 'int', p: 'pom', g: '', t: "Jouer l'interprète", c: "Une victime anglaise d'un côté, ton chef de l'autre. Ton chef parle français, tu fais le lien.", r: 'TWO voices: an English-speaking casualty (speaks English) and a French fire officer (speaks French). Start each part with the speaker label "Casualty:" or "Chef :". The officer asks a question in French for the learner to translate into English; the casualty answers in English and the learner must report it back in French', o: ['Traduire une question en anglais', 'Rapporter la réponse en français', "Transmettre une consigne à la victime"] },
  { id: 'ext', p: 'pom', g: 'casque', t: 'Explique un extincteur', c: "Un nouvel arrivant ne sait pas s'en servir. Explique étape par étape.", r: 'a new recruit who has never used a fire extinguisher and asks simple questions', o: ['Dire comment le dégoupiller', 'Dire où viser', 'Donner une consigne de sécurité'] },
  { id: 'arr', p: 'off', g: 'chantier', t: 'Premier jour sur la plateforme', c: "Tu descends de l'hélicoptère. Ton responsable t'accueille.", r: 'an offshore supervisor welcoming the learner, a new worker, on the rig', o: ["Dire qui tu es et d'où tu viens", 'Demander où est ta cabine', 'Demander le point de rassemblement'] },
  { id: 'brf', p: 'off', g: 'chantier', t: 'Briefing avant le poste', c: "On prépare un levage avec du vent. Comprends les risques et pose tes questions.", r: 'a deck foreman running a toolbox talk before a crane lift on a windy day', o: ['Reformuler un danger', 'Poser une question sur la sécurité', 'Dire quel sera ton rôle'] },
  { id: 'rel', p: 'off', g: 'chantier', t: 'La relève', c: "Ton collègue finit, tu commences. Comprends ce qui s'est passé pendant son poste.", r: 'a tired colleague handing over the shift; one pump had a problem overnight, mention details only when asked', o: ["Demander ce qui s'est passé", "Demander ce qu'il reste à faire", 'Souhaiter un bon repos'] },
  { id: 'sho', p: 'off', g: 'chantier', t: 'Arrêter un travail dangereux', c: "Quelqu'un travaille sans harnais. Il est pressé et n'a pas envie d'arrêter.", r: 'a stubborn, hurried worker working at height without a harness, who gives in only to clear and calm arguments', o: ["Lui dire d'arrêter", 'Expliquer le danger', 'Proposer une solution'] },
  { id: 'ent', p: 'cla', g: '', t: "Entretien d'embauche", c: 'Tu postules à un poste offshore. Présente-toi et parle de ton expérience.', r: 'a recruiter for an offshore company interviewing the learner; asks one question at a time', o: ['Te présenter en trois phrases', "Raconter une situation où tu as gardé ton calme", 'Poser une question sur le poste'] },
  { id: 'con', p: 'cla', g: '', t: 'Parler contrat', c: 'On te propose un poste. Rotation, salaire, logement, billets : renseigne-toi et négocie.', r: 'an HR manager offering a job; answers only what is asked and leaves some room to negotiate', o: ['Demander le rythme de rotation', 'Parler du salaire', 'Demander qui paie le voyage'] },
  { id: 'can', p: 'cla', g: '', t: 'À la cantine', c: "Un collègue s'assoit en face de toi. Discute de tout et de rien.", r: 'a friendly colleague making small talk over lunch', o: ['Parler de ton week-end', 'Lui poser une question sur lui', 'Réagir à une blague ou une histoire'] },
  { id: 'per', p: 'cla', g: '', t: 'Tu ne comprends rien', c: 'Cette personne parle vite, avec des mots compliqués. Fais répéter et reformuler sans paniquer.', r: 'someone who gives directions far too fast with idioms and hard words, and rephrases more simply only when the learner asks', o: ['Faire répéter', 'Demander le sens d\'un mot', 'Vérifier que tu as compris'] },
  { id: 'pan', p: 'out', g: 'chantier', t: 'Décrire une panne', c: 'Une machine est arrêtée. Décris le problème au mécanicien au téléphone.', r: 'a mechanic on the phone trying to diagnose a broken machine from the learner\'s description', o: ['Dire quelle machine est en panne', 'Décrire le bruit, la fuite ou le symptôme', "Demander quand il peut venir"] },
  { id: 'cha', p: 'out', g: 'chantier', t: 'Une journée de chantier', c: "Le chef d'équipe distribue le travail. Il te faut des outils.", r: 'a site foreman giving the learner jobs for the day on a building site', o: ['Reformuler ce que tu dois faire', 'Demander un outil', 'Signaler un problème'] },
  { id: 'may', p: 'mer', g: '', t: 'Un voilier en détresse', c: 'Tu es à la radio. Un voilier prend l\'eau.', r: 'the skipper of a sailing boat taking on water, calling on channel 16; the learner is the coastguard radio operator', o: ['Demander la position', 'Demander combien ils sont', 'Donner une consigne et rassurer'] },
  { id: 'gar', p: 'pas', g: '', t: 'Au garage moto', c: 'Ta moto fait un drôle de bruit. Explique au mécano.', r: 'a motorbike mechanic in an English-speaking country, passionate about bikes', o: ['Décrire le bruit', 'Demander le prix', 'Parler de ta moto'] },
  { id: 'dro', p: 'pas', g: '', t: 'Contrôle de drone', c: "Tu fais voler ton drone au bord de la mer. Quelqu'un vient te demander si c'est autorisé.", r: 'a coastal ranger politely checking whether the learner may fly a drone here', o: ['Expliquer ce que tu fais', 'Demander les règles', 'Proposer de te déplacer'] }
];

const WRITES = [
  { id: 'cr', t: "Compte rendu d'intervention", c: "Raconte une intervention, vraie ou inventée : où, quand, ce que tu as vu, ce que tu as fait.", s: 'pom' },
  { id: 'rl', t: 'Relève de poste', c: "Laisse une note à ton collègue : ce qui est fait, ce qui reste, ce qu'il faut surveiller.", s: 'off' },
  { id: 'ml', t: 'Mail à un recruteur', c: 'Présente-toi, dis quel poste t\'intéresse et quand tu es disponible.', s: 'cla' },
  { id: 'ds', t: 'Décris ce que tu vois', c: 'Regarde la scène animée et décris-la : le lieu, ce qui bouge, le temps qu\'il fait.', s: '*' }
];
const SCENE_EN = {
  cla: 'a bright city street with a clock tower, trees, clouds, a red bus driving past and a plane in the sky',
  pom: 'a red fire engine with flashing blue lights speeding along a street in the evening, buildings behind it, one window on fire with smoke',
  off: 'an oil rig at sea with a yellow crane and a burning flare, a helicopter flying past, a supply boat on the waves, the sun',
  out: 'a workshop with tools on the wall, two turning gears and a hammer hitting a nail on a bench, with sparks',
  mer: 'a small sailing boat in rough sea at night, a red and white lighthouse with a turning beam, storm clouds and lightning',
  pas: 'a rider on a black and green motorbike on a mountain road at sunset, with a drone following in the sky'
};
