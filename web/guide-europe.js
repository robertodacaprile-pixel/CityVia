/* European editorial guide: landmark descriptions and local food. No article text retrieved from Wikipedia.
   Tourism links are official visitor portals; exact ticket and menu prices are separately sourced. */
const EU_ALIAS={'Munich':'München','Monaco di Baviera':'München','Brussels':'Bruxelles','Brussel':'Bruxelles','Athína':'Athens','Athina':'Athens','Atene':'Athens','Warsaw':'Warszawa','Varsavia':'Warszawa','Copenhagen':'København','Copenaghen':'København','Bucharest':'București','Bucarest':'București','Chisinau':'Chișinău','Geneva':'Genève','Cologne':'Köln','Nuremberg':'Nürnberg','Antwerp':'Antwerpen','Bruges':'Brugge','Prague':'Praha','Vienna':'Wien','Lisbon':'Lisboa','La Valletta':'Valletta','Kiev':'Kyiv','Zurigo':'Zürich','Edimburgo':'Edinburgh','Londra':'London','Parigi':'Paris','Barcellona':'Barcelona','Spalato':'Split','Fiume':'Rijeka','Ragusa':'Dubrovnik','Pola':'Pula','Rovigno':'Rovinj','Pirano':'Piran','Salisburgo':'Salzburg','Cracovia':'Kraków','Danzica':'Gdańsk','Breslavia':'Wrocław','Francoforte':'Frankfurt am Main','Seville':'Sevilla','Cordoba':'Córdoba','Malaga':'Málaga','Geneva':'Genève','Moscow':'Moscow','Saint Petersburg':'Saint Petersburg'};
const EU_CC={},EU_MONUMENTS={};
const e5=(it,en,de,es,fr)=>[it,en,de||en,es||en,fr||en];
function euCity(key,cc,tour,it,en,de,es,fr){
 EU_CC[key]=cc; if(!INFO[key])INFO[key]={places:[],restaurants:[],hotels:[]};
 if(!GUIDE[key])guideCity(key,tour,e5(it,en,de,es,fr));else if(!INFO[key].tour)INFO[key].tour=tour;
}
function euPlace(c,n,k,lat,lon,u,it,en,de,es,fr,access='check'){
 if(!INFO[c])return;let source=u||INFO[c].tour;
 const equivalent={'Paris|Torre Eiffel':'Tour Eiffel','Praha|Castello di Praga':'Pražský hrad','Praha|Piazza della Città Vecchia':'Staroměstské náměstí','Wien|Schönbrunn':'Schloss Schönbrunn','Ljubljana|Castello di Lubiana':'Ljubljanski grad','Ljubljana|Triplo Ponte':'Tromostovje'};
 n=equivalent[c+'|'+n]||n;
 if(!GUIDE[c]?.notes?.[n])monument(c,n,lat,lon,k,source,access,e5(it,en,de,es,fr),source);

 (EU_MONUMENTS[c]??=[]).push(n);
}
const EU_TOURS={
Paris:['FR','https://parisjetaime.com/','La capitale della Senna, tra grandi musei, boulevard, caffè e quartieri storici.','The Seine capital: museums, boulevards, cafés and historic districts.'],
London:['GB','https://www.visitlondon.com/','Londra racconta secoli di storia lungo il Tamigi, tra palazzi, mercati e musei.','Centuries of history along the Thames, with palaces, markets and museums.'],
Barcelona:['ES','https://www.barcelonaturisme.com/','Modernismo catalano, mare, quartieri gotici e mercati alimentari.','Catalan modernism, sea, Gothic streets and food markets.'],
Madrid:['ES','https://www.esmadrid.com/','Piazze monumentali, musei e vita nei quartieri di tapas.','Monumental squares, museums and lively tapas neighbourhoods.'],
Lisboa:['PT','https://www.visitlisboa.com/','Quartieri in collina, azulejos, tram e panorami sul Tago.','Hillside neighbourhoods, tiles, trams and Tagus views.'],
Porto:['PT','https://visitporto.travel/','Porto sul Douro, cantine storiche, facciate in azulejos e ponti.','Douro waterfront, historic cellars, tile façades and bridges.'],
Wien:['AT','https://www.wien.info/','Residenze imperiali, musica, caffè storici e architettura della Secessione.','Imperial residences, music, historic cafés and Secession architecture.'],
Praha:['CZ','https://prague.eu/','La Moldava, il castello e un centro ricco di architetture gotiche e barocche.','The Vltava, castle and Gothic and Baroque old town.'],
Ljubljana:['SI','https://www.visitljubljana.com/','Capitale verde slovena, ponti di Plečnik e vivace mercato sul fiume.','A green capital with Plečnik bridges and a lively riverside market.'],
Zagreb:['HR','https://www.infozagreb.hr/','Città Alta medievale e città bassa ottocentesca, mercati e caffè.','Medieval Upper Town and nineteenth-century Lower Town, markets and cafés.'],
Budapest:['HU','https://www.budapestinfo.hu/','Due città sul Danubio: Buda collinare e Pest con viali e terme.','Two sides of the Danube: hilly Buda and Pest with boulevards and baths.'],
Berlin:['DE','https://www.visitberlin.de/','Memorie della divisione tedesca, musei, parchi e arte contemporanea.','Memories of German division, museums, parks and contemporary art.'],
Amsterdam:['NL','https://www.iamsterdam.com/','Canali, case a timpano, musei e cultura ciclabile.','Canals, gabled houses, museums and cycling culture.'],
Bruxelles:['BE','https://www.visit.brussels/','Grand-Place, Art Nouveau, fumetti, cioccolato e quartieri europei.','Grand-Place, Art Nouveau, comics and chocolate.'],
Athens:['GR','https://www.thisisathens.org/','La capitale greca unisce siti antichi, colline e quartieri di taverne.','Ancient sites, hills and lively tavern neighbourhoods.'],
Warszawa:['PL','https://go2warsaw.pl/','Una capitale ricostruita dopo la guerra, tra palazzi, parchi e memorie.','A capital rebuilt after war, with palaces, parks and memorials.'],
Kraków:['PL','https://krakow.travel/','Centro medievale, castello del Wawel e quartiere storico di Kazimierz.','Medieval centre, Wawel Castle and historic Kazimierz.'],
Dublin:['IE','https://www.visitdublin.com/','Il fiume Liffey, college storici, biblioteche e tradizione dei pub.','The Liffey, historic colleges, libraries and pub culture.'],
Stockholm:['SE','https://www.visitstockholm.com/','Una capitale su isole e acqua, fra Gamla Stan, musei marittimi e design.','An island capital with Gamla Stan, maritime museums and design.'],
København:['DK','https://www.visitcopenhagen.com/','Canali, palazzi reali, design e spazi urbani pensati per muoversi a piedi e in bici.','Canals, royal palaces, design and walkable, cycle-friendly urban spaces.'],
Oslo:['NO','https://www.visitoslo.com/','Fiordo, architettura contemporanea, musei e parchi di scultura.','Fjord, contemporary architecture, museums and sculpture parks.'],
Helsinki:['FI','https://www.myhelsinki.fi/','Design nordico, architettura neoclassica e fortezze sulle isole.','Nordic design, neoclassical architecture and island fortifications.'],
Reykjavík:['IS','https://visitreykjavik.is/','Capitale nordica fra baia, architettura moderna e storia islandese.','Nordic capital with harbour, modern architecture and Icelandic history.'],
Tallinn:['EE','https://www.visittallinn.ee/','Città medievale fortificata, torri, botteghe e quartieri marittimi.','Medieval walled town, towers, workshops and maritime districts.'],
Riga:['LV','https://www.liveriga.com/','Centro anseatico, facciate Art Nouveau e mercato centrale.','Hanseatic old town, Art Nouveau streets and central market.'],
Vilnius:['LT','https://www.govilnius.lt/','Cupole barocche, vie acciottolate e quartieri artistici.','Baroque domes, cobbled streets and artistic neighbourhoods.'],
București:['RO','https://visitbucharest.today/','Il centro storico, edifici Belle Époque e monumenti della recente storia rumena.','Old Town, Belle Époque buildings and monuments of recent Romanian history.'],
Bratislava:['SK','https://www.visitbratislava.com/','Castello sul Danubio, mura e piazze del piccolo centro storico.','Danube castle, old walls and squares in the compact historic centre.'],
Sofia:['BG','https://visitsofia.bg/','Strati romani, chiese ortodosse e montagne alle porte della capitale.','Roman layers, Orthodox churches and mountains at the capital’s edge.'],
Belgrade:['RS','https://www.tob.rs/','Fortezza alla confluenza dei fiumi e quartieri di cultura e cucina balcanica.','Fortress at the river confluence and Balkan culinary neighbourhoods.'],
Sarajevo:['BA','https://www.visitsarajevo.ba/','Incrocio di culture ottomane, austro-ungariche e balcaniche.','A meeting point of Ottoman, Austro-Hungarian and Balkan cultures.'],
Tirana:['AL','https://www.visit-tirana.com/','Piazze colorate, architetture del Novecento e storia albanese.','Colourful squares, twentieth-century architecture and Albanian history.'],
Skopje:['MK','https://skopje.gov.mk/','Bazar storico, ponte di pietra e fortezza sopra il fiume Vardar.','Historic bazaar, stone bridge and fortress above the Vardar.'],
Podgorica:['ME','https://podgorica.travel/','Ponti, fiumi e antichi quartieri nella capitale montenegrina.','Bridges, rivers and old districts in the Montenegrin capital.'],
Pristina:['XK','https://prishtinaonline.com/','Una capitale giovane fra memoria storica e cultura contemporanea.','A young capital with historical memorials and contemporary culture.'],
Valletta:['MT','https://www.visitmalta.com/','Bastioni, chiese barocche e vedute sui porti naturali maltesi.','Bastions, Baroque churches and views over natural harbours.'],
Zürich:['CH','https://www.zuerich.com/','Città sul lago con chiese storiche, gallerie, tram e passeggiate lungo la Limmat.','Lakeside city with historic churches, galleries and riverside walks.'],
Bern:['CH','https://www.bern.com/','Portici medievali, fontane e l’ansa del fiume Aar.','Medieval arcades, fountains and the bend of the Aare.'],
Genève:['CH','https://www.geneve.com/','Lago Lemano, città vecchia e istituzioni internazionali.','Lake Geneva, old town and international institutions.'],
Luxembourg:['LU','https://www.luxembourg-city.com/','Fortificazioni, valli profonde e quartieri storici.','Fortifications, deep valleys and historic quarters.'],
Nicosia:['CY','https://www.visitcyprus.com/','La capitale cipriota con mura veneziane e quartieri storici.','Cypriot capital with Venetian walls and historic districts.'],
München:['DE','https://www.munich.travel/','Piazze bavaresi, residenze, giardini e birrerie tradizionali.','Bavarian squares, residences, gardens and traditional beer halls.'],
Salzburg:['AT','https://www.salzburg.info/','Mozart, architettura barocca e fortezza sopra la Salzach.','Mozart, Baroque architecture and fortress above the Salzach.'],
Graz:['AT','https://www.graztourismus.at/','Centro storico ai piedi dello Schlossberg, cortili rinascimentali e design.','Historic centre below the Schlossberg, Renaissance courtyards and design.'],
Innsbruck:['AT','https://www.innsbruck.info/','Città alpina con palazzi imperiali e vedute sulle montagne.','Alpine city with imperial palaces and mountain views.'],
Dubrovnik:['HR','https://tzdubrovnik.hr/','Mura a picco sull’Adriatico e città di pietra.','Walls above the Adriatic and an old town of stone.'],
Split:['HR','https://visitsplit.com/','Il palazzo di Diocleziano è il cuore ancora abitato della città.','Diocletian’s Palace remains the living heart of the city.'],
Rijeka:['HR','https://visitrijeka.hr/','Una città portuale con mercati, passeggiata del Korzo e castello di Tersatto.','Port city with markets, Korzo promenade and Trsat Castle.'],
Pula:['HR','https://www.pulainfo.hr/','Resti romani e porto dell’Istria, dominati dall’Arena.','Istrian port and Roman remains dominated by its Arena.'],
Piran:['SI','https://www.portoroz.si/','Borgo adriatico con architettura veneziana, piazze e cucina marina.','Adriatic town with Venetian architecture, squares and seafood.'],
Bled:['SI','https://www.bled.si/','Lago alpino e isola, castello e passeggiate panoramiche.','Alpine lake, island, castle and panoramic walks.'],
Marseille:['FR','https://www.marseille-tourisme.com/','Porto mediterraneo, quartieri storici e cucina provenzale.','Mediterranean port, historic districts and Provençal food.'],
Lyon:['FR','https://www.visiterlyon.com/','Città fra Rodano e Saona, vie rinascimentali e bouchon tradizionali.','City between Rhône and Saône, Renaissance streets and traditional bouchons.'],
Nice:['FR','https://www.explorenicecotedazur.com/','Passeggiata sul mare, città vecchia e sapori nizzardi.','Sea promenade, Old Town and Niçois flavours.'],
Sevilla:['ES','https://visitasevilla.es/','Palazzi mudéjar, patios e tradizione andalusa.','Mudéjar palaces, courtyards and Andalusian traditions.'],
Granada:['ES','https://turismo.granada.org/','Alhambra, quartieri collinari e tradizione delle tapas.','Alhambra, hillside quarters and tapas tradition.'],
Valencia:['ES','https://www.visitvalencia.com/','Città storica, mercati, architettura contemporanea e riso valenciano.','Historic city, markets, contemporary architecture and Valencian rice.'],
Brugge:['BE','https://www.visitbruges.be/','Canali e architettura medievale delle Fiandre.','Canals and medieval Flemish architecture.'],
Edinburgh:['GB','https://edinburgh.org/','Castello roccioso, Royal Mile e quartieri georgiani.','Rock-top castle, Royal Mile and Georgian neighbourhoods.'],
Istanbul:['TR','https://visit.istanbul/','Una città fra Europa e Asia; mosaici, moschee, mercati e Bosforo.','A city between Europe and Asia, with mosques, markets and the Bosphorus.'],
Kyiv:['UA','https://guide.kyivcity.gov.ua/','Patrimonio di chiese, colline e architetture lungo il Dnipro; consultare avvisi ufficiali prima del viaggio.','Churches, hills and architecture along the Dnipro; consult official travel advisories.'],
Minsk:['BY','https://minsk.gov.by/','Piazze monumentali, parchi e storia urbana; consultare gli avvisi di viaggio ufficiali.','Monumental squares, parks and urban history; consult official travel advisories.'],
Moscow:['RU','https://discover.moscow/','Patrimonio monumentale, musei e piazze storiche; consultare gli avvisi ufficiali di viaggio.','Monuments, museums and historic squares; consult official travel advisories.'],
'Saint Petersburg':['RU','https://visit-petersburg.ru/','Canali e palazzi imperiali; consultare gli avvisi ufficiali di viaggio.','Canals and imperial palaces; consult official travel advisories.'],
Tbilisi:['GE','https://georgia.travel/','Case con balconi, terme sulfuree e colline sul Kura.','Balconied houses, sulphur baths and hills along the Kura.'],
Yerevan:['AM','https://armenia.travel/','Pietra di tufo rosa, piazze vaste e musei della storia armena.','Pink tuff architecture, broad squares and Armenian history museums.'],
Baku:['AZ','https://azerbaijan.travel/','La città fortificata, il lungomare e architettura contemporanea sul Caspio.','Walled city, waterfront and modern architecture on the Caspian.'],
Vaduz:['LI','https://tourismus.li/','Capitale alpina con castello sulla collina e musei lungo il centro.','Alpine capital with hilltop castle and museums.'],
Monaco:['MC','https://www.visitmonaco.com/','Piccolo principato fra mare, rocca storica, giardini e porto.','Small principality with sea, historic rock, gardens and harbour.'],
'Andorra la Vella':['AD','https://visitandorra.com/','Capitale dei Pirenei, tra strade di montagna e patrimonio romanico.','Pyrenean capital with mountain streets and Romanesque heritage.'],
'Chișinău':['MD','https://visit.chisinau.md/','Parchi, viali e patrimonio culturale moldavo.','Parks, avenues and Moldovan cultural heritage.']
};
for(const [c,a] of Object.entries(EU_TOURS))euCity(c,...a);
const EU_LANDMARKS=`
Paris|Torre Eiffel|monument|48.8584|2.2945|https://www.toureiffel.paris/|Costruita per l’Esposizione universale del 1889, la torre in ferro domina il Campo di Marte. Sali alle terrazze prenotando l’orario.|The iron tower built for the 1889 World’s Fair overlooks the Champ de Mars; reserve a timed visit.
Paris|Musée d’Orsay|museum|48.8600|2.3266|https://www.musee-orsay.fr/|In una stazione ferroviaria del 1900, grandi collezioni di arte ottocentesca e impressionista; osserva il grande orologio.|In a 1900 railway station, collections of nineteenth-century and Impressionist art.
Paris|Arc de Triomphe|monument|48.8738|2.2950|https://www.paris-arc-de-triomphe.fr/|Arco celebrativo voluto da Napoleone: dalla terrazza si riconoscono i viali radiali e gli Champs-Élysées.|Napoleon’s triumphal arch offers a rooftop view of the radiating avenues.
Paris|Sainte-Chapelle|monument|48.8554|2.3450|https://www.sainte-chapelle.fr/|Cappella gotica reale celebre per le alte vetrate del XIII secolo, sull’Île de la Cité.|Royal Gothic chapel known for its towering thirteenth-century stained glass.
Paris|Montmartre e Sacré-Cœur|walk|48.8867|2.3431|https://parisjetaime.com/|Salita al quartiere degli artisti, la basilica bianca e la vista sui tetti. Per i dislivelli verifica funicolare e accessi.|Artists’ quarter, white basilica and panoramic city views; check the funicular.
Paris|Jardin du Luxembourg|walk|48.8462|2.3372|https://www.senat.fr/visite/jardin/|Giardini, statue e fontane attorno al palazzo del Senato; sosta piacevole fra Quartiere Latino e Saint-Germain.|Gardens, sculptures and fountains around the Senate palace.
London|Tower of London|museum|51.5081|-0.0759|https://www.hrp.org.uk/tower-of-london/|Fortezza sulla riva del Tamigi con storia medievale, mura e gioielli della Corona; visita richiede tempo.|Medieval fortress by the Thames, with ramparts and the Crown Jewels.
London|Westminster Abbey|monument|51.4993|-0.1273|https://www.westminster-abbey.org/|Chiesa gotica legata alle incoronazioni britanniche, con monumenti funebri e memoria letteraria.|Gothic abbey associated with British coronations and literary memorials.
London|British Museum|museum|51.5194|-0.1270|https://www.britishmuseum.org/|Collezioni archeologiche e artistiche mondiali, dal mondo egizio alla Grecia antica. Controlla prenotazione e mostre.|World archaeology and art, including Egypt and ancient Greece; check booking rules.
London|Tower Bridge|monument|51.5055|-0.0754|https://www.towerbridge.org.uk/|Il ponte levatoio vittoriano unisce le due rive e ospita un percorso nelle passerelle alte e sale macchine.|Victorian bascule bridge with high walkways and historic engine rooms.
London|Palace of Westminster e Big Ben|monument|51.5007|-0.1246|https://www.parliament.uk/visiting/|Sede del Parlamento lungo il Tamigi. Big Ben è il nome della campana, nella Elizabeth Tower.|Parliament on the Thames; Big Ben is the bell inside Elizabeth Tower.
London|National Gallery|museum|51.5089|-0.1283|https://www.nationalgallery.org.uk/|Pinacoteca di Trafalgar Square, con dipinti europei dal Medioevo all'Ottocento.|Trafalgar Square gallery of European paintings from medieval to nineteenth-century art.
Barcelona|Casa Batlló|museum|41.3917|2.1650|https://www.casabatllo.es/|Facciata ondulata, mosaici e interni di Gaudí: un esempio della fantasia modernista sul Passeig de Gràcia.|Gaudí’s wavy façade, mosaics and interiors on Passeig de Gràcia.
Barcelona|La Pedrera - Casa Milà|museum|41.3954|2.1620|https://www.lapedrera.com/|Edificio modernista con tetto scultoreo, cortili e soluzioni strutturali innovative.|Modernist building with sculptural roof, courtyards and innovative structure.
Barcelona|Palau de la Música Catalana|monument|41.3875|2.1753|https://www.palaumusica.cat/|Auditorium modernista di Domènech i Montaner, celebre per mosaici, vetri colorati e balconate.|Modernist concert hall known for mosaics, coloured glass and balconies.
Barcelona|Mercat de la Boqueria|walk|41.3817|2.1716|https://www.boqueria.barcelona/|Mercato alimentare sulle Ramblas: banconi di frutta, pesce, salumi e tapas, affollato nelle ore di punta.|Food market on La Rambla, with produce, fish, charcuterie and tapas.
Barcelona|Montjuïc|walk|41.3635|2.1651|https://www.barcelonaturisme.com/|Collina dei giardini, del castello e di musei, con vedute del porto. Verifica dislivelli e collegamenti.|Hill with gardens, castle, museums and harbour views; check gradients and transport.
Madrid|Museo del Prado|museum|40.4138|-3.6921|https://www.museodelprado.es/|Pinacoteca con Velázquez, Goya, El Greco e pittura europea. Imperdibile per capire la storia dell’arte spagnola.|Gallery with Velázquez, Goya, El Greco and European painting.
Madrid|Palacio Real|museum|40.4179|-3.7143|https://www.patrimonionacional.es/|Residenza rappresentativa della monarchia, sale di Stato e cortili affacciati sui giardini.|Royal ceremonial residence with state rooms and courtyards.
Madrid|Plaza Mayor|piazza|40.4154|-3.7074|https://www.esmadrid.com/|Grande piazza porticata del centro storico; architettura uniforme e vivaci botteghe nei dintorni.|Large arcaded historic square with regular façades and lively surrounding shops.
Madrid|Parque del Retiro|walk|40.4153|-3.6845|https://www.esmadrid.com/|Parco storico con lago, passeggiate e padiglioni; perfetto per una pausa dal centro.|Historic park with lake, paths and pavilions.
Madrid|Museo Reina Sofía|museum|40.4086|-3.6942|https://www.museoreinasofia.es/|Museo dell’arte contemporanea spagnola con Guernica di Picasso e opere del Novecento.|Modern Spanish art museum featuring Picasso’s Guernica.
Lisboa|Mosteiro dos Jerónimos|monument|38.6979|-9.2066|https://www.museusemonumentos.pt/|Monastero manuelino di Belém, con chiostro scolpito e legami con l’età delle esplorazioni.|Manueline monastery at Belém with carved cloister and exploration-era history.
Lisboa|Torre de Belém|monument|38.6916|-9.2160|https://www.museusemonumentos.pt/|Torre fortificata sulle rive del Tago; le scale interne sono strette, verificare accessibilità.|Fortified Tagus tower with narrow internal stairs; check accessibility.
Lisboa|Castelo de São Jorge|monument|38.7139|-9.1335|https://castelodesaojorge.pt/|Cittadella collinare con mura e terrazze dalla vista ampia sulla città; terreno in pendenza.|Hilltop citadel with ramparts and views; terrain is sloped.
Lisboa|Praça do Comércio|piazza|38.7078|-9.1365|https://www.visitlisboa.com/|Piazza aperta sul Tago, circondata da portici e dall’Arco di Rua Augusta.|Riverside square framed by arcades and the Rua Augusta Arch.
Lisboa|Alfama|walk|38.7117|-9.1296|https://www.visitlisboa.com/|Vicoli stretti, miradouros panoramici, case rivestite di azulejos e locali del fado.|Narrow lanes, viewpoints, tiled houses and fado venues.
Porto|Ponte Dom Luís I|monument|41.1400|-8.6130|https://visitporto.travel/|Ponte in ferro sul Douro a due livelli, con veduta sulle rive di Porto e Vila Nova de Gaia.|Two-level iron bridge with panoramic views across the Douro.
Porto|Torre dos Clérigos|monument|41.1457|-8.6146|https://www.torredosclerigos.pt/|Campanile barocco, simbolo della città; la salita offre una prospettiva sui tetti.|Baroque bell tower, a city landmark; climb for panoramic views.
Porto|Estação de São Bento|monument|41.1455|-8.6104|https://visitporto.travel/|Atrio ferroviario rivestito da pannelli di azulejos raffiguranti scene storiche portoghesi.|Railway station hall with tile panels depicting Portuguese history.
Wien|Schönbrunn|museum|48.1845|16.3122|https://www.schoenbrunn.at/|Residenza estiva degli Asburgo con appartamenti imperiali, giardini e Gloriette panoramica.|Habsburg summer residence with imperial apartments, gardens and Gloriette.
Wien|Stephansdom|monument|48.2085|16.3731|https://www.stephanskirche.at/|Cattedrale gotica dal tetto policromo; è possibile visitare parti della chiesa e le torri secondo le aperture.|Gothic cathedral with polychrome roof; parts and towers may be visited.
Wien|Belvedere|museum|48.1916|16.3808|https://www.belvedere.at/|Palazzi barocchi e giardino ospitano arte austriaca, fra cui il Bacio di Klimt.|Baroque palaces and gardens housing Austrian art, including Klimt’s Kiss.
Wien|Hofburg|museum|48.2077|16.3658|https://www.hofburg-wien.at/|Complesso imperiale con cortili, musei e appartamenti storici al centro della città.|Imperial complex of courtyards, museums and historic apartments.
Wien|MuseumsQuartier|walk|48.2038|16.3580|https://www.mqw.at/|Grandi cortili e musei di arte moderna in antiche scuderie imperiali.|Modern art museums and public courtyards in former imperial stables.
Praha|Castello di Praga|monument|50.0909|14.4000|https://www.hrad.cz/|Complesso fortificato che comprende cattedrale di San Vito, palazzi e Vicolo d’Oro.|Fortified complex containing St Vitus Cathedral, palaces and Golden Lane.
Praha|Piazza della Città Vecchia|piazza|50.0870|14.4212|https://prague.eu/|Municipio e orologio astronomico, chiese gotiche e case dalle diverse architetture.|Old Town Hall and astronomical clock, Gothic churches and diverse façades.
Praha|Josefov|walk|50.0900|14.4182|https://www.jewishmuseum.cz/|Quartiere ebraico storico con sinagoghe e antico cimitero; consultare orari e regole di visita.|Historic Jewish quarter with synagogues and old cemetery.
Praha|Vyšehrad|walk|50.0648|14.4178|https://www.praha-vysehrad.cz/|Fortezza sulla Moldava, parco e cimitero di importanti personalità ceche.|Vltava fortress, park and cemetery of notable Czech figures.
Praha|Casa Danzante|monument|50.0755|14.4142|https://prague.eu/|Edificio contemporaneo di forme sinuose presso il fiume, notevole contrasto con i palazzi storici.|Contemporary curved building by the river, contrasting with historic houses.
Ljubljana|Castello di Lubiana|monument|46.0488|14.5085|https://www.ljubljanskigrad.si/|Fortezza sopra il centro storico, con mostre e panorama raggiungibile anche in funicolare.|Fortress above the old town, with exhibitions and a funicular.
Ljubljana|Triplo Ponte|monument|46.0511|14.5060|https://www.visitljubljana.com/|Tre ponti che collegano la piazza Prešeren alla città storica, opera urbanistica di Plečnik.|Three bridges by Plečnik linking Prešeren Square to the old town.
Ljubljana|Mercato Centrale|walk|46.0510|14.5091|https://www.visitljubljana.com/|Banchi di prodotti sloveni e portici lungo il fiume, progettati da Plečnik.|Slovenian produce stalls and riverside arcades by Plečnik.
Ljubljana|Parco Tivoli|walk|46.0556|14.4934|https://www.visitljubljana.com/|Grande parco cittadino con viali alberati, sculture e sentieri per una pausa verde.|Large city park with tree-lined avenues and sculptures.
Zagreb|Chiesa di San Marco|monument|45.8160|15.9730|https://www.infozagreb.hr/|Chiesa medievale famosa per il tetto policromo con stemmi storici.|Medieval church known for its colourful heraldic tiled roof.
Zagreb|Dolac|walk|45.8143|15.9781|https://www.infozagreb.hr/|Mercato cittadino di frutta, verdure e prodotti regionali ai piedi della Città Alta.|City produce market below the Upper Town.
Zagreb|Museo delle relazioni interrotte|museum|45.8147|15.9737|https://brokenships.com/|Oggetti e storie personali provenienti da relazioni finite, raccolti in un museo narrativo.|Objects and personal stories from relationships that have ended.
Budapest|Parlamento ungherese|monument|47.5070|19.0457|https://www.parlament.hu/|Edificio neogotico lungo il Danubio con cupola e sale rappresentative; prenotazione per le visite.|Neo-Gothic parliament by the Danube; reserve interior tours.
Budapest|Bastione dei Pescatori|monument|47.5017|19.0348|https://www.budapestinfo.hu/|Terrazze neoromaniche sul colle di Buda, con panorama su Pest e Parlamento.|Neo-Romanesque terraces above Buda with views across Pest.
Budapest|Basilica di Santo Stefano|monument|47.5009|19.0539|https://bazilika.biz/|Grande basilica neoclassica, nota per la reliquia di Santo Stefano e la terrazza panoramica.|Neoclassical basilica, relic of King Stephen and panoramic terrace.
Budapest|Mercato Centrale|walk|47.4871|19.0585|https://www.budapestinfo.hu/|Mercato coperto con paprika, salumi, frutta e banchi di cucina ungherese.|Covered market for paprika, meats, produce and Hungarian food.
Budapest|Terme Széchenyi|museum|47.5187|19.0821|https://www.szechenyibath.hu/|Complesso termale nel parco cittadino con vasche interne ed esterne. Verificare regole e accessibilità.|Thermal complex in City Park, indoor and outdoor pools; check rules.
Berlin|Porta di Brandeburgo|monument|52.5163|13.3777|https://www.visitberlin.de/|Porta neoclassica, simbolo della divisione e successiva riunificazione della Germania.|Neoclassical gate, symbol of German division and reunification.
Berlin|Reichstag|monument|52.5186|13.3762|https://www.bundestag.de/|Parlamento con cupola vetrata e vista della città; documenti e prenotazione richiesti per la visita.|Parliament with glass dome and skyline view; identification and booking required.
Berlin|East Side Gallery|walk|52.5050|13.4397|https://www.visitberlin.de/|Tratto conservato del Muro trasformato in galleria di murales all’aperto.|Preserved stretch of the Wall with outdoor murals.
Berlin|Isola dei Musei|museum|52.5177|13.4010|https://www.smb.museum/|Complesso di musei su un’isola della Sprea, con raccolte archeologiche e artistiche; verificare lavori e aperture.|Museum complex on the Spree with archaeology and art; check renovations.
Berlin|Memoriale del Muro|museum|52.5351|13.3903|https://www.stiftung-berliner-mauer.de/|Memoria della divisione della città, con resti della frontiera e testimonianze storiche.|Memorial to city division with border remains and historical accounts.
Amsterdam|Rijksmuseum|museum|52.3600|4.8852|https://www.rijksmuseum.nl/|Museo nazionale delle arti olandesi, con Rembrandt, Vermeer e opere del Secolo d’Oro.|Dutch national art museum with Rembrandt, Vermeer and Golden Age works.
Amsterdam|Van Gogh Museum|museum|52.3584|4.8811|https://www.vangoghmuseum.nl/|Racconta vita, opere e sperimentazione di Vincent van Gogh attraverso dipinti e disegni.|Paintings and drawings trace Vincent van Gogh’s life and experiments.
Amsterdam|Casa di Anna Frank|museum|52.3752|4.8840|https://www.annefrank.org/|Casa-museo della memoria della persecuzione nazista; ingresso con fascia oraria da prenotare.|House museum remembering Nazi persecution; timed booking required.
Amsterdam|Grachtengordel|walk|52.3700|4.8897|https://www.iamsterdam.com/|Cintura storica di canali con ponti e case a timpano. Ideale per passeggiate senza fretta.|Historic canal ring with bridges and gabled houses.
Bruxelles|Grand-Place|piazza|50.8467|4.3525|https://www.visit.brussels/|Piazza circondata da case delle corporazioni e municipio gotico, fra le più scenografiche del Belgio.|Grand square lined with guild houses and Gothic town hall.
Bruxelles|Atomium|museum|50.8950|4.3415|https://atomium.be/|Struttura a sfere d’acciaio dell’Expo 1958, con mostre e vista panoramica.|Steel-sphere structure from Expo 1958 with exhibitions and panoramic views.
Bruxelles|Musée Magritte|museum|50.8428|4.3570|https://musee-magritte-museum.be/|Collezione dedicata a René Magritte e al surrealismo belga.|Collection devoted to René Magritte and Belgian Surrealism.
Athens|Acropoli|monument|37.9715|23.7267|https://hhticket.gr/|Collina dei templi antichi: Partenone, Eretteo e Propilei; percorso in pietra e in pendenza.|Ancient temple hill with Parthenon, Erechtheion and Propylaea; uneven ground.
Athens|Museo dell’Acropoli|museum|37.9684|23.7285|https://www.theacropolismuseum.gr/|Edificio moderno dedicato ai ritrovamenti dell’Acropoli e alle sculture del Partenone.|Modern museum devoted to Acropolis finds and Parthenon sculptures.
Athens|Agorà antica|museum|37.9747|23.7225|https://hhticket.gr/|Antico spazio civile e commerciale, con il Tempio di Efesto e la Stoà ricostruita.|Ancient civic and commercial centre with Temple of Hephaestus and reconstructed Stoa.
Athens|Plaka e Anafiotika|walk|37.9733|23.7290|https://www.thisisathens.org/|Vicoli ai piedi dell’Acropoli, case basse, piazzette e taverne.|Lanes below the Acropolis with low houses, small squares and tavernas.
Warszawa|Città Vecchia e Piazza del Mercato|walk|52.2498|21.0121|https://go2warsaw.pl/|Centro ricostruito dopo il 1945, con case colorate, mura e monumento alla sirena.|Old Town rebuilt after 1945, with colourful houses and city mermaid.
Warszawa|Castello Reale|museum|52.2478|21.0141|https://www.zamek-krolewski.pl/|Residenza storica ricostruita nel dopoguerra, con sale e collezioni d’arte.|Historic royal residence rebuilt after war, with rooms and art collections.
Warszawa|Parco Łazienki|walk|52.2149|21.0367|https://www.lazienki-krolewskie.pl/|Giardini reali con Palazzo sull’Isola, sculture e monumento a Chopin.|Royal gardens with Palace on the Isle, sculptures and Chopin memorial.
Kraków|Rynek Główny|piazza|50.0617|19.9373|https://krakow.travel/|Grande piazza medievale, con mercato dei tessuti Sukiennice e basilica di Santa Maria.|Medieval market square with Cloth Hall and St Mary’s Basilica.
Kraków|Wawel|museum|50.0542|19.9353|https://wawel.krakow.pl/|Collina del castello reale e cattedrale, cuore della storia polacca.|Royal castle hill and cathedral, central to Polish history.
Kraków|Kazimierz|walk|50.0515|19.9450|https://krakow.travel/|Quartiere storico ebraico con sinagoghe, memoria e vivace vita di strada.|Historic Jewish district with synagogues, memorials and lively streets.
Dublin|Trinity College e Book of Kells|museum|53.3438|-6.2546|https://www.visittrinity.ie/|Campus storico con Biblioteca e celebre manoscritto miniato medievale.|Historic campus with library and medieval illuminated manuscript.
Dublin|Dublin Castle|museum|53.3429|-6.2674|https://www.dublincastle.ie/|Castello e complesso governativo, testimone della storia politica irlandese.|Castle and government complex reflecting Ireland’s political history.
Dublin|St Patrick’s Cathedral|monument|53.3395|-6.2715|https://www.stpatrickscathedral.ie/|Grande cattedrale gotica con memoria di Jonathan Swift e storia ecclesiastica.|Large Gothic cathedral associated with Jonathan Swift.
Stockholm|Gamla Stan|walk|59.3250|18.0700|https://www.visitstockholm.com/|Vecchia città fra stradine, piazza Stortorget e palazzi colorati.|Old Town of winding lanes, Stortorget and colourful buildings.
Stockholm|Vasa Museum|museum|59.3280|18.0910|https://www.vasamuseet.se/|Conserva la nave Vasa del 1628 recuperata dal fondale, con mostre sulla vita marittima.|Preserved 1628 Vasa warship, recovered from the seabed, with maritime exhibits.
Stockholm|Palazzo Reale|museum|59.3268|18.0716|https://www.kungligaslotten.se/|Palazzo reale e musei con sale cerimoniali e storia della monarchia svedese.|Royal palace and museums with ceremonial rooms and monarchy history.
København|Nyhavn|walk|55.6797|12.5900|https://www.visitcopenhagen.com/|Canale con case colorate e antiche imbarcazioni; un luogo classico per passeggiare.|Historic harbour with brightly painted houses and old boats.
København|Rosenborg Slot|museum|55.6856|12.5772|https://www.kongernessamling.dk/|Castello rinascimentale con tesori reali e giardino del Re.|Renaissance castle containing royal treasures.
København|Tivoli|walk|55.6737|12.5683|https://www.tivoli.dk/|Parco di divertimenti storico con giardini, spettacoli e decorazioni stagionali.|Historic amusement park with gardens, shows and seasonal decorations.
Oslo|Operahuset|monument|59.9075|10.7532|https://www.operaen.no/|Edificio contemporaneo sul fiordo, con tetto inclinato percorribile e panorami sul porto.|Contemporary fjord-side opera house with walkable sloping roof.
Oslo|Parco Vigeland|walk|59.9275|10.7017|https://vigeland.museum.no/|Grande parco di sculture di Gustav Vigeland, fra figure in pietra e bronzo.|Large Gustav Vigeland sculpture park with stone and bronze works.
Oslo|Fram Museum|museum|59.9034|10.6997|https://frammuseum.no/|Museo della navigazione polare attorno alla nave Fram e alle esplorazioni artiche e antartiche.|Polar exploration museum built around the ship Fram.
Helsinki|Helsingin tuomiokirkko|monument|60.1704|24.9522|https://www.myhelsinki.fi/|Cattedrale bianca neoclassica sopra la Piazza del Senato, punto di riferimento della capitale.|White neoclassical cathedral above Senate Square.
Helsinki|Suomenlinna|monument|60.1451|24.9881|https://suomenlinna.fi/|Fortezza marittima su più isole, raggiungibile in traghetto; sentieri e bastioni possono essere irregolari.|Island sea fortress accessible by ferry; paths may be uneven.
Helsinki|Temppeliaukio|monument|60.1730|24.9250|https://www.temppeliaukionkirkko.fi/|Chiesa scavata nella roccia con cupola in rame e luce naturale.|Rock-hewn church with copper ceiling and natural light.
Tallinn|Piazza del Municipio|piazza|59.4370|24.7451|https://www.visittallinn.ee/|Piazza medievale del centro anseatico con il municipio gotico.|Medieval Hanseatic square with Gothic town hall.
Tallinn|Toompea e cattedrale Aleksandr Nevskij|monument|59.4357|24.7394|https://www.visittallinn.ee/|Collina storica, punti panoramici e cattedrale ortodossa dalle cupole a cipolla.|Historic hill, viewpoints and onion-domed Orthodox cathedral.
Riga|Casa delle Teste Nere|museum|56.9474|24.1066|https://www.melngalvjunams.lv/|Edificio della storica confraternita mercantile con facciata riccamente decorata, ricostruito dopo la guerra.|Decorated merchant brotherhood house, rebuilt after wartime destruction.
Riga|Albert iela|walk|56.9586|24.1090|https://www.liveriga.com/|Via celebre per le facciate Art Nouveau con sculture, ornamenti e geometrie.|Street famous for Art Nouveau façades, sculpture and ornament.
Vilnius|Torre di Gediminas|monument|54.6867|25.2908|https://www.govilnius.lt/|Torre del castello superiore, simbolo della città e belvedere sulla città vecchia.|Upper Castle tower, a city symbol with old-town views.
Vilnius|Porta dell’Aurora|monument|54.6740|25.2893|https://www.govilnius.lt/|Storica porta urbana con cappella e preziosa immagine mariana.|Historic city gate with chapel and revered Marian icon.
București|Palazzo del Parlamento|monument|44.4275|26.0874|https://cic.cdep.ro/|Edificio monumentale del periodo comunista; visita guidata solo nelle aree aperte.|Vast communist-era building, guided visits to designated areas.
București|Atheneul Român|monument|44.4414|26.0975|https://www.fge.org.ro/|Sala da concerto neoclassica con cupola e affreschi, simbolo culturale rumeno.|Neoclassical concert hall with dome and frescoes.
Bratislava|Castello di Bratislava|museum|48.1420|17.1001|https://www.snm.sk/|Castello bianco quadrangolare sopra il Danubio, con raccolte di storia e terrazze.|Four-towered castle overlooking the Danube, with history displays.
Bratislava|Porta di San Michele|monument|48.1457|17.1066|https://www.visitbratislava.com/|Porta medievale con torre, fra i resti delle fortificazioni storiche.|Medieval city gate with tower, a surviving part of the old defences.
Sofia|Cattedrale Aleksandr Nevskij|monument|42.6958|23.3328|https://visitsofia.bg/|Grande cattedrale ortodossa neobizantina con cupole dorate.|Large Neo-Byzantine Orthodox cathedral with gilded domes.
Sofia|Chiesa di Boyana|monument|42.6446|23.2662|https://boyanachurch.org/|Chiesa medievale con affreschi del XIII secolo; gli accessi interni sono limitati.|Medieval church with thirteenth-century frescoes and limited interior access.
Belgrade|Kalemegdan e fortezza di Belgrado|walk|44.8230|20.4500|https://www.tob.rs/|Fortezza alla confluenza di Sava e Danubio, con bastioni, parco e panorama.|Fortress at the Sava-Danube confluence, with ramparts and park.
Belgrade|Tempio di San Sava|monument|44.7980|20.4681|https://www.tob.rs/|Grande chiesa ortodossa dalla cupola monumentale e interni ricchi di mosaici.|Large Orthodox church with monumental dome and mosaic interiors.
Sarajevo|Baščaršija|walk|43.8591|18.4310|https://www.visitsarajevo.ba/|Antico bazar ottomano con botteghe, fontana Sebilj e locali di cucina bosniaca.|Old Ottoman bazaar with workshops, Sebilj fountain and Bosnian food.
Sarajevo|Ponte Latino|monument|43.8578|18.4289|https://www.visitsarajevo.ba/|Ponte storico sul Miljacka vicino ai luoghi dell'attentato del 1914, da contestualizzare nel museo cittadino.|Historic Miljacka bridge near a site of major twentieth-century history.
Tirana|Piazza Skanderbeg|piazza|41.3282|19.8187|https://www.visit-tirana.com/|Piazza centrale fra monumento a Skanderbeg, moschea Et’hem Bey e istituzioni culturali.|Central square with Skanderbeg monument, Et’hem Bey mosque and cultural institutions.
Tirana|Bunk’Art 2|museum|41.3264|19.8190|https://www.bunkart.al/|Museo della memoria del regime comunista all’interno di un ex bunker, con documenti e testimonianze.|Museum of communist-era repression in a former bunker.
Skopje|Ponte di Pietra|monument|41.9960|21.4322|https://skopje.gov.mk/|Ponte storico sul Vardar che collega piazza Macedonia e l’antico bazar.|Historic Vardar bridge connecting Macedonia Square and the old bazaar.
Skopje|Fortezza Kale|monument|42.0009|21.4335|https://skopje.gov.mk/|Mura sulla collina, con panorama sulla città; accessi da verificare.|Hilltop fortress walls and city views; check access.
Valletta|Concattedrale di San Giovanni|museum|35.8978|14.5126|https://www.stjohnscocathedral.com/|Interno barocco ricchissimo, pavimenti in marmo e tele di Caravaggio.|Rich Baroque interiors, marble floors and Caravaggio paintings.
Valletta|Upper Barrakka Gardens|walk|35.8948|14.5114|https://www.visitmalta.com/|Giardini panoramici sopra il Grand Harbour e le Tre Città.|Panoramic gardens above Grand Harbour and the Three Cities.
Valletta|Forte Sant’Elmo|museum|35.9020|14.5184|https://heritagemalta.mt/|Fortezza all’imbocco dei porti, con museo sulla storia militare maltese.|Fortress at the harbour entrance, with Malta’s military history museum.
Zürich|Grossmünster|monument|47.3701|8.5441|https://www.zuerich.com/|Chiesa romanica con due torri, legata alla Riforma svizzera.|Romanesque twin-towered church associated with the Swiss Reformation.
Zürich|Fraumünster|monument|47.3698|8.5416|https://www.zuerich.com/|Chiesa storica sulle rive della Limmat, nota per le vetrate di Marc Chagall.|Historic riverside church with Marc Chagall stained glass.
Bern|Zytglogge|monument|46.9480|7.4478|https://www.bern.com/|Torre dell’orologio medievale nel centro porticato, con figure meccaniche e quadrante astronomico.|Medieval clock tower with mechanical figures and astronomical dial.
Bern|Città Vecchia|walk|46.9480|7.4505|https://www.bern.com/|Portici, fontane rinascimentali e scorci dell’Aar nel centro storico UNESCO.|Arcades, Renaissance fountains and Aare views in the UNESCO old town.
Genève|Jet d'Eau|monument|46.2073|6.1559|https://www.geneve.com/|Fontana monumentale del lago, visibile dal lungolago; getto variabile secondo meteo e manutenzione.|Lakeside fountain, operating subject to weather and maintenance.
Genève|Cattedrale di Saint-Pierre|monument|46.2010|6.1483|https://www.geneve.com/|Cattedrale della città vecchia, con legami alla Riforma e sito archeologico sottostante.|Old Town cathedral with Reformation history and archaeological site below.
Luxembourg|Casemates du Bock|museum|49.6118|6.1375|https://www.luxembourg-city.com/|Gallerie delle antiche fortificazioni scolpite nella roccia; verificare gradini e passaggi.|Galleries cut into the rock beneath old fortifications; check stairs.
Luxembourg|Chemin de la Corniche|walk|49.6100|6.1350|https://www.luxembourg-city.com/|Passeggiata panoramica sopra la valle del Grund, le case e le fortificazioni.|Panoramic walk above the Grund valley, houses and fortifications.
München|Marienplatz|piazza|48.1374|11.5755|https://www.munich.travel/|Piazza centrale con nuovo municipio neogotico e carillon del Glockenspiel.|Central square with Neo-Gothic New Town Hall and Glockenspiel.
München|Residenz|museum|48.1397|11.5794|https://www.residenz-muenchen.de/|Grande complesso palaziale dei sovrani bavaresi, con sale storiche, cortili e tesoro.|Bavarian royal palace complex with historic rooms, courtyards and treasury.
München|Viktualienmarkt|walk|48.1360|11.5760|https://www.munich.travel/|Mercato di prodotti regionali, formaggi, salumi, brezel e piatti pronti.|Market for regional produce, cheese, sausages, pretzels and meals.
Salzburg|Fortezza Hohensalzburg|monument|47.7950|13.0472|https://www.salzburg-burgen.at/|Fortezza sul monte con musei e vedute della città e delle Alpi.|Hilltop fortress with museums and views of city and Alps.
Salzburg|Casa natale di Mozart|museum|47.8001|13.0435|https://mozarteum.at/|Casa in Getreidegasse in cui nacque Mozart, con documenti e oggetti del compositore.|Getreidegasse house where Mozart was born, with documents and artefacts.
Graz|Schlossberg e Uhrturm|walk|47.0753|15.4371|https://www.graztourismus.at/|Collina con la storica torre dell’orologio; panorama sui tetti rossi del centro.|Hill with historic clock tower and views across the red roofs.
Graz|Kunsthaus|museum|47.0715|15.4347|https://www.museum-joanneum.at/|Museo d’arte contemporanea dalla forma organica, noto come Friendly Alien.|Organic-shaped contemporary art museum known as the Friendly Alien.
Innsbruck|Goldenes Dachl|monument|47.2688|11.3933|https://www.innsbruck.info/|Loggia imperiale dal tetto di tegole dorate, nel cuore della città vecchia.|Imperial balcony with a gilded roof in the Old Town.
Innsbruck|Hofburg Innsbruck|museum|47.2695|11.3951|https://www.hofburg-innsbruck.at/|Residenza imperiale degli Asburgo, con interni storici e sale di rappresentanza.|Habsburg imperial residence with historic interiors and state rooms.
Dubrovnik|Mura di Dubrovnik|monument|42.6410|18.1096|https://tzdubrovnik.hr/|Circuito delle mura medievali con torri e vista sul mare; numerose scale e tratti esposti.|Medieval wall circuit with towers and sea views; numerous stairs.
Dubrovnik|Stradun|walk|42.6411|18.1092|https://tzdubrovnik.hr/|Via lastricata che attraversa la città vecchia fra porte, palazzi e fontane.|Stone-paved street through the Old Town between gates, palaces and fountains.
Split|Palazzo di Diocleziano|monument|43.5082|16.4402|https://visitsplit.com/|Residenza imperiale romana integrata nella città moderna, con Peristilio, sotterranei e cattedrale.|Roman imperial residence integrated into the modern city, with Peristyle, cellars and cathedral.
Split|Riva|walk|43.5078|16.4391|https://visitsplit.com/|Passeggiata sul porto con palme e caffè ai piedi della città storica.|Harbour promenade with palm trees and cafés below the Old Town.
Rijeka|Castello di Tersatto|monument|45.3326|14.4559|https://visitrijeka.hr/|Fortezza sulla collina con veduta del Quarnero e del porto.|Hilltop fortress overlooking Kvarner and the harbour.
Rijeka|Korzo|walk|45.3267|14.4421|https://visitrijeka.hr/|Via principale pedonale e commerciale con palazzi storici e torre civica.|Main pedestrian shopping street with historic buildings and civic clock tower.
Pula|Arena di Pola|monument|44.8734|13.8500|https://www.pulainfo.hr/|Grande anfiteatro romano in pietra, fra i meglio conservati, usato anche per eventi.|Large well-preserved Roman stone amphitheatre, also used for events.
Pula|Tempio di Augusto|monument|44.8702|13.8439|https://www.pulainfo.hr/|Tempio romano sul Foro, con portico classico e reperti lapidei.|Roman temple on the Forum, with classical portico and stone finds.
Piran|Piazza Tartini|piazza|45.5285|13.5684|https://www.portoroz.si/|Piazza affacciata sul borgo storico, dedicata al violinista Giuseppe Tartini.|Historic town square dedicated to violinist Giuseppe Tartini.
Piran|Chiesa di San Giorgio|monument|45.5297|13.5688|https://www.portoroz.si/|Chiesa sulla collina con campanile di stile veneziano e vista sull’Adriatico.|Hilltop church with Venetian-style bell tower and Adriatic views.
Bled|Castello di Bled|monument|46.3694|14.1018|https://www.blejski-grad.si/|Castello su una rupe sopra il lago, con museo e terrazze.|Castle on a cliff above the lake, with museum and terraces.
Bled|Lago di Bled e isola|walk|46.3623|14.0935|https://www.bled.si/|Passeggiata attorno al lago alpino, vedute dell’isola e delle montagne; barche su itinerari autorizzati.|Alpine lakeside walks, island and mountain views.
Marseille|Vieux-Port|walk|43.2951|5.3737|https://www.marseille-tourisme.com/|Porto antico circondato da ristoranti e fortificazioni, punto di partenza per il centro storico.|Old harbour framed by restaurants and fortifications.
Marseille|Notre-Dame de la Garde|monument|43.2840|5.3710|https://www.notredamedelagarde.fr/|Basilica neobizantina sulla collina, con mosaici e veduta del Mediterraneo.|Neo-Byzantine hilltop basilica with mosaics and sea views.
Lyon|Basilique Notre-Dame de Fourvière|monument|45.7623|4.8225|https://www.fourviere.org/|Basilica sulla collina con mosaici e panorama sui due fiumi.|Hilltop basilica with mosaics and views over the two rivers.
Lyon|Vieux Lyon e traboules|walk|45.7604|4.8272|https://www.visiterlyon.com/|Quartiere rinascimentale con passaggi interni fra le case; rispettare le abitazioni e gli accessi.|Renaissance quarter with passages through buildings; respect residences.
Nice|Promenade des Anglais|walk|43.6946|7.2597|https://www.explorenicecotedazur.com/|Lungomare della Baia degli Angeli, fra spiagge, palme e facciate storiche.|Seafront of the Bay of Angels, with beaches, palms and historic façades.
Nice|Cours Saleya|walk|43.6969|7.2752|https://www.explorenicecotedazur.com/|Mercato storico della città vecchia, con fiori, prodotti e specialità provenzali.|Old Town market for flowers, produce and local specialities.
Sevilla|Real Alcázar|museum|37.3830|-5.9915|https://www.alcazarsevilla.org/|Palazzo reale con decorazioni mudéjar, cortili e giardini.|Royal palace with Mudéjar decoration, courtyards and gardens.
Sevilla|Cattedrale e Giralda|monument|37.3861|-5.9926|https://www.catedraldesevilla.es/|Cattedrale gotica e campanile derivato dal minareto almohade; salita con rampe.|Gothic cathedral and tower derived from an Almohad minaret.
Granada|Alhambra|museum|37.1761|-3.5881|https://www.alhambra-patronato.es/|Complesso palaziale nasride con cortili, stucchi, acqua e giardini del Generalife; prenotare in anticipo.|Nasrid palace complex with courtyards, stucco, water and Generalife gardens; book ahead.
Granada|Albaicín|walk|37.1813|-3.5926|https://turismo.granada.org/|Quartiere collinare con vicoli, case bianche e mirador su Alhambra e Sierra Nevada.|Hill district with narrow lanes, white houses and views of the Alhambra.
Valencia|Mercado Central|walk|39.4736|-0.3787|https://www.mercadocentralvalencia.es/|Mercato modernista con cupole e vetrate, prodotti locali e banchi gastronomici.|Modernist market with domes, stained glass and local produce.
Valencia|Ciudad de las Artes y las Ciencias|museum|39.4549|-0.3517|https://cac.es/|Complesso contemporaneo di architetture futuristiche, scienza, acquario e spazi pubblici.|Futuristic architectural complex of science, aquarium and public spaces.
Brugge|Markt e Belfort|piazza|51.2089|3.2242|https://www.visitbruges.be/|Piazza medievale con campanile civico e facciate storiche.|Medieval market square with civic belfry and historic façades.
Brugge|Canali e Rozenhoedkaai|walk|51.2071|3.2277|https://www.visitbruges.be/|Scorci dei canali sulle case medievali, particolarmente suggestivi al tramonto.|Canal views of medieval houses, especially attractive at sunset.
Edinburgh|Edinburgh Castle|museum|55.9486|-3.1999|https://www.edinburghcastle.scot/|Castello sulla roccia vulcanica, con storia scozzese, salite e panorami della capitale.|Castle on volcanic rock, Scottish history, steep paths and city views.
Edinburgh|Royal Mile|walk|55.9503|-3.1883|https://edinburgh.org/|Via storica fra castello e Holyrood, con vicoli, cortili e architettura in pietra.|Historic street between castle and Holyrood with stone lanes and courtyards.
Istanbul|Hagia Sophia|monument|41.0086|28.9802|https://visit.istanbul/|Edificio monumentale con storia bizantina e ottomana; verificare regole di visita e aree aperte.|Monumental Byzantine and Ottoman building; check visitor rules.
Istanbul|Moschea Blu|monument|41.0054|28.9768|https://visit.istanbul/|Moschea ottomana dai sei minareti, ricca di piastrelle. Rispettare orari di preghiera e abbigliamento.|Ottoman mosque with six minarets and tiles; respect prayer times and dress rules.
Istanbul|Gran Bazar|walk|41.0107|28.9681|https://visit.istanbul/|Dedalo di botteghe coperte, gioielli, tessuti e artigianato.|Labyrinth of covered shops selling jewellery, textiles and crafts.
`.trim().split('\n');
for(const row of EU_LANDMARKS){const [c,n,k,la,lo,u,it,en]=row.split('|');euPlace(c,n,k,+la,+lo,u,it,en);}
/* Country-level specialities complement, rather than replace, city-specific food.
   Indicative ranges are per portion, in local currency; no estimate if not sufficiently grounded. */
const EU_FOOD=`
FR|Soupe à l’oignon|savory|3|10|EUR|Zuppa di cipolle caramellate, brodo, pane tostato e formaggio gratinato.|Caramelised onion soup with stock, toasted bread and melted cheese.
FR|Bœuf bourguignon|savory|12|23|EUR|Manzo stufato lentamente con vino rosso, verdure e spezie.|Slow-braised beef with red wine, vegetables and seasoning.
FR|Steak frites|savory|12|23|EUR|Bistecca con patatine fritte, spesso con salsa al pepe.|Steak with fries, often pepper sauce.
FR|Confit de canard|savory|14|25|EUR|Coscia d’anatra cotta lentamente nel proprio grasso e rosolata.|Duck leg slowly cooked in its fat and crisped.
FR|Croque-monsieur|savory|6|12|EUR|Toast al prosciutto e formaggio, gratinato.|Grilled ham and cheese sandwich.
FR|Ratatouille|savory|7|15|EUR|Stufato provenzale di verdure estive ed erbe.|Provençal vegetable stew with herbs.
FR|Crème brûlée|sweet|4|9|EUR|Crema cotta alla vaniglia con crosta di zucchero caramellato.|Vanilla custard with a caramelised sugar crust.
FR|Tarte Tatin|sweet|3|9|EUR|Torta rovesciata di mele caramellate.|Upside-down caramelised apple tart.
FR|Macaron|sweet|2|4|EUR|Due gusci di meringa alle mandorle farciti di crema.|Almond meringue shells with creamy filling.
FR|Pain au chocolat|sweet|1|4|EUR|Sfoglia lievitata al burro con barrette di cioccolato.|Buttery laminated pastry with chocolate.
ES|Patatas bravas|savory|4|9|EUR|Patate fritte con salsa brava piccante; spesso con allioli.|Fried potatoes with spicy brava sauce, sometimes allioli.
ES|Pa amb tomàquet|savory|2|5|EUR|Pane catalano strofinato con pomodoro e condito con olio e sale.|Catalan bread rubbed with tomato, olive oil and salt.
ES|Bomba de la Barceloneta|savory|4|7|EUR|Crocchetta di patate e carne, servita con salse.|Potato-and-meat croquette served with sauces.
ES|Paella valenciana|savory|13|25|EUR|Riso cotto in padella larga con pollo, coniglio, fagioli e zafferano.|Rice cooked in a broad pan with chicken, rabbit, beans and saffron.
ES|Fideuà|savory|12|24|EUR|Pasta corta cotta come una paella, spesso con pesce e crostacei.|Short pasta cooked like paella, often with seafood.
ES|Gazpacho|savory|4|9|EUR|Zuppa fredda andalusa di pomodoro, peperoni, cetriolo e olio.|Cold Andalusian tomato, pepper, cucumber and olive oil soup.
ES|Bocadillo de calamares|savory|5|10|EUR|Panino madrileno ripieno di calamari fritti.|Madrid sandwich filled with fried squid.
ES|Cocido madrileño|savory|15|26|EUR|Stufato di ceci, carne, verdure e brodo, tipico di Madrid.|Madrid chickpea, meat and vegetable stew.
ES|Crema catalana|sweet|4|8|EUR|Crema di latte all’aroma di agrumi e cannella, con zucchero bruciato.|Citrus-and-cinnamon custard with burnt sugar topping.
ES|Churros con chocolate|sweet|4|8|EUR|Frittelle allungate da intingere nel cioccolato denso.|Fried dough sticks dipped in thick chocolate.
ES|Tarta de Santiago|sweet|4|7|EUR|Torta galiziana alle mandorle, spesso con croce di zucchero a velo.|Galician almond cake often decorated with a sugar cross.
PT|Bacalhau à Brás|savory|10|20|EUR|Baccalà sfilacciato con patate sottili, uovo, cipolla e olive.|Shredded salt cod with fine potatoes, egg, onion and olives.
PT|Pataniscas de bacalhau|savory|9|15|EUR|Frittelle portoghesi di baccalà, farina e prezzemolo.|Portuguese salt-cod fritters with flour and parsley.
PT|Bifana|savory|3|7|EUR|Panino di maiale marinato in aglio e spezie.|Pork sandwich with garlic-and-spice marinade.
PT|Caldo verde|savory|3|7|EUR|Zuppa di patate e cavolo verde, a volte con chouriço.|Potato and greens soup, sometimes with chouriço.
PT|Francesinha|savory|10|17|EUR|Panino ricco di carni e formaggio in salsa, specialità di Porto.|Porto sandwich of meats and cheese in a rich sauce.
PT|Arroz doce|sweet|3|6|EUR|Riso dolce al latte, profumato con limone e cannella.|Sweet rice pudding with lemon and cinnamon.
PT|Pão de ló|sweet|3|6|EUR|Torta soffice alle uova, in alcune varianti con cuore cremoso.|Soft egg sponge cake, sometimes with a creamy centre.
DE|Berliner Currywurst|savory|5|16|EUR|Salsiccia tagliata a pezzi con salsa di pomodoro al curry.|Sliced sausage with curry tomato sauce.
DE|Eisbein|savory|14|25|EUR|Stinco di maiale salmistrato e cotto, spesso con crauti e patate.|Cured pork knuckle, often with sauerkraut and potatoes.
DE|Königsberger Klopse|savory|10|19|EUR|Polpette di carne in salsa chiara ai capperi.|Meatballs in a pale caper sauce.
DE|Käsespätzle|savory|10|18|EUR|Gnocchetti agli albumi o uova con formaggio e cipolle croccanti.|Egg noodles with cheese and crispy onions.
DE|Weißwurst|savory|6|12|EUR|Salsiccia bianca bavarese, con senape dolce e brezel.|Bavarian white sausage with sweet mustard and pretzel.
DE|Schwarzwälder Kirschtorte|sweet|4|8|EUR|Torta al cioccolato, ciliegie e panna, tipica della Foresta Nera.|Black Forest chocolate, cherry and cream cake.
DE|Berliner Pfannkuchen|sweet|2|4|EUR|Bombolone fritto ripieno di confettura.|Fried doughnut filled with jam.
AT|Tafelspitz|savory|18|32|EUR|Manzo bollito lentamente in brodo, servito con rafano e patate.|Slow-simmered beef, served with horseradish and potatoes.
AT|Rindsgulasch|savory|14|22|EUR|Stufato di manzo con cipolla e paprika, accompagnato da pane o gnocchi.|Beef stew with onion and paprika, with bread or dumplings.
AT|Kaiserschmarrn|sweet|7|15|EUR|Dolce soffice di frittata spezzettata, zucchero a velo e composta.|Shredded fluffy pancake with icing sugar and fruit compote.
AT|Sachertorte|sweet|5|10|EUR|Torta di cioccolato con confettura di albicocca e glassa.|Chocolate cake with apricot jam and glaze.
AT|Salzburger Nockerl|sweet|8|15|EUR|Morbido soufflé dolce salisburghese, servito caldo.|Soft Salzburg dessert soufflé, served warm.
SI|Jota|savory|5|12|EUR|Minestra di fagioli, crauti e patate, spesso con carne affumicata.|Soup of beans, sauerkraut and potatoes, sometimes smoked meat.
SI|Ričet|savory|5|11|EUR|Zuppa d’orzo con fagioli e ortaggi.|Barley soup with beans and vegetables.
SI|Štruklji|savory|6|13|EUR|Rotoli di pasta bolliti o cotti, farciti di ricotta, erbe o altri ingredienti.|Boiled or baked dough rolls filled with cottage cheese or herbs.
SI|Idrijski žlikrofi|savory|8|15|EUR|Ravioli di Idrija con patate e cipolla, conditi con sughi.|Idrija dumplings filled with potato and onion.
SI|Blejska kremšnita|sweet|4|8|EUR|Dolce di Bled a strati di sfoglia, crema e panna.|Bled cream cake of puff pastry, custard and whipped cream.
SI|Prekmurska gibanica|sweet|4|8|EUR|Torta a strati con papavero, ricotta, noci e mele.|Layered pastry with poppy seed, cottage cheese, walnuts and apple.
HR|Zagorski štrukli|savory|10|13|EUR|Pasta sottile ripiena di formaggio fresco, bollita o gratinata.|Thin dough filled with fresh cheese, boiled or baked.
HR|Crni rižot|savory|11|22|EUR|Risotto dalmata al nero di seppia e frutti di mare.|Dalmatian black squid-ink risotto with seafood.
HR|Pašticada|savory|14|25|EUR|Manzo marinato e stufato con salsa aromatica, spesso con gnocchi.|Braised marinated beef with rich sauce, often with gnocchi.
HR|Fritule|sweet|3|6|EUR|Piccole frittelle dolci adriatiche spesso agli agrumi.|Small Adriatic sweet fritters, often citrus-flavoured.
HR|Rožata|sweet|4|8|EUR|Budino caramellato di latte e uova, legato a Dubrovnik.|Dubrovnik-style caramel milk-and-egg custard.
CZ|Kulajda|savory|90|160|CZK|Zuppa cremosa di funghi, patate, aneto e uovo.|Creamy mushroom, potato, dill and egg soup.
CZ|Vepřo knedlo zelo|savory|180|350|CZK|Maiale arrosto con gnocchi di pane e cavolo.|Roast pork with bread dumplings and cabbage.
CZ|Bramborák|savory|80|180|CZK|Frittella di patate con aglio e maggiorana.|Potato pancake with garlic and marjoram.
CZ|Koláč|sweet|30|80|CZK|Dolce lievitato con ripieno di papavero, frutta o ricotta.|Yeast pastry with poppy seed, fruit or curd filling.
CZ|Ovocné knedlíky|sweet|90|190|CZK|Gnocchi dolci farciti di frutta, spesso con burro e ricotta.|Sweet fruit-filled dumplings, often with butter and cottage cheese.
HU|Lángos|savory|2000|6500|HUF|Focaccia di pasta lievitata fritta, con panna acida e formaggio.|Fried yeast flatbread topped with sour cream and cheese.
HU|Paprikás csirke|savory|3500|7000|HUF|Pollo in salsa cremosa alla paprika, accompagnato da galuska.|Chicken in creamy paprika sauce, served with dumplings.
HU|Pörkölt|savory|4000|8000|HUF|Stufato denso alla paprika, da non confondere con la zuppa gulyás.|Thick paprika stew, distinct from goulash soup.
HU|Somlói galuska|sweet|1500|3500|HUF|Dessert di pan di Spagna, crema, noci e cioccolato.|Sponge dessert with custard, walnuts and chocolate.
HU|Kürtőskalács|sweet|1000|3000|HUF|Dolce a cilindro di pasta lievitata, cotto attorno a un rullo e caramellato.|Cylindrical yeast pastry baked on a roller and caramelised.
GB|Fish pie|savory|10|20|GBP|Torta di pesce in salsa cremosa ricoperta da purè.|Creamy fish pie topped with mashed potato.
GB|Pie and mash|savory|5|12|GBP|Tortino salato di carne con purè, classico londinese.|London-style meat pie with mashed potatoes.
GB|Sunday roast|savory|12|25|GBP|Arrosto della domenica con Yorkshire pudding, verdure e salsa.|Sunday roast with Yorkshire pudding, vegetables and gravy.
GB|Full English breakfast|savory|8|16|GBP|Colazione salata con uova, salsicce, bacon, fagioli e pane.|Breakfast of eggs, sausages, bacon, beans and toast.
GB|Scone|sweet|3|7|GBP|Piccola focaccina dolce da tè, con confettura e panna densa.|Tea pastry served with jam and clotted cream.
GB|Sticky toffee pudding|sweet|5|10|GBP|Torta umida ai datteri con salsa al caramello.|Moist date sponge with toffee sauce.
IE|Beef and Guinness stew|savory|15|23|EUR|Stufato di manzo alla birra scura, con ortaggi e patate.|Beef stew with dark beer, vegetables and potatoes.
IE|Seafood chowder|savory|8|18|EUR|Zuppa cremosa irlandese con pesce e frutti di mare.|Creamy Irish fish and seafood soup.
IE|Boxty|savory|8|16|EUR|Frittella di patate tipica irlandese.|Traditional Irish potato pancake.
IE|Soda bread|savory|2|6|EUR|Pane lievitato con bicarbonato e latticello, denso e rustico.|Rustic bread leavened with baking soda and buttermilk.
IE|Apple tart|sweet|5|9|EUR|Crostata di mele, spesso con crema o gelato.|Apple tart, often with custard or ice cream.
NL|Bitterballen|savory|6|10|EUR|Crocchette rotonde fritte con ripieno cremoso di carne.|Round deep-fried croquettes with creamy meat filling.
NL|Stamppot|savory|13|21|EUR|Purè di patate mescolato con verdure e servito con carni o salsiccia.|Potato mash mixed with vegetables, served with meat or sausage.
NL|Erwtensoep|savory|6|12|EUR|Zuppa densa di piselli spezzati, spesso con salsiccia.|Thick split pea soup, often with sausage.
NL|Kibbeling|savory|6|13|EUR|Bocconcini di pesce impanati e fritti, con salsa.|Battered fried fish bites with dipping sauce.
NL|Poffertjes|sweet|4|9|EUR|Mini pancake soffici, con burro e zucchero a velo.|Small fluffy pancakes with butter and icing sugar.
NL|Appeltaart|sweet|4|8|EUR|Torta olandese alta alle mele, spesso con panna.|Deep Dutch apple pie, often served with cream.
BE|Moules-frites|savory|15|28|EUR|Cozze cotte in pentola e servite con patatine fritte.|Pot-cooked mussels served with Belgian fries.
BE|Carbonnade flamande|savory|17|25|EUR|Stufato fiammingo di manzo alla birra, servito con patate.|Flemish beef stew cooked with beer and served with potatoes.
BE|Croquettes aux crevettes|savory|8|16|EUR|Crocchette fritte con gamberi grigi del Mare del Nord.|Fried croquettes with North Sea grey shrimp.
BE|Stoemp|savory|8|15|EUR|Purè di patate e verdure, spesso con salsiccia.|Potato and vegetable mash, often with sausage.
BE|Gaufre de Bruxelles|sweet|3|8|EUR|Cialda rettangolare leggera e croccante, con zucchero a velo.|Light crisp rectangular waffle with icing sugar.
BE|Pralines|sweet|2|8|EUR|Cioccolatini ripieni, venduti singolarmente o a peso.|Filled chocolates sold individually or by weight.
PL|Żurek|savory|12|30|PLN|Zuppa acidula di segale fermentata, spesso con salsiccia e uovo.|Sour fermented rye soup, often with sausage and egg.
PL|Bigos|savory|20|45|PLN|Stufato di crauti, carne, funghi e spezie.|Sauerkraut stew with meat, mushrooms and spices.
PL|Kotlet schabowy|savory|25|45|PLN|Cotoletta di maiale impanata, con patate e verdure.|Breaded pork cutlet with potatoes and vegetables.
PL|Zapiekanka|savory|10|25|PLN|Mezza baguette abbrustolita con funghi, formaggio e salse.|Toasted half-baguette with mushrooms, cheese and sauces.
PL|Pączki|sweet|5|12|PLN|Bomboloni polacchi ripieni di confettura.|Polish jam-filled doughnuts.
PL|Sernik|sweet|10|24|PLN|Torta polacca al formaggio fresco twaróg.|Polish cheesecake made with twaróg curd.
GR|Tzatziki|savory|3|7|EUR|Crema di yogurt, cetriolo, aglio e olio.|Yogurt, cucumber, garlic and olive oil dip.
GR|Spanakopita|savory|3|10|EUR|Sfoglia ripiena di spinaci e feta.|Phyllo pastry filled with spinach and feta.
GR|Pastitsio|savory|9|16|EUR|Pasta al forno con ragù e besciamella.|Baked pasta with meat sauce and béchamel.
GR|Gyros|savory|4|15|EUR|Carne arrostita allo spiedo, servita in pita o al piatto.|Spit-roasted meat served in pita or on a plate.
GR|Loukoumades|sweet|3|8|EUR|Palline fritte ricoperte di miele e cannella.|Fried dough balls topped with honey and cinnamon.
GR|Baklava|sweet|4|9|EUR|Dolce di strati di sfoglia, frutta secca e sciroppo.|Layers of pastry, nuts and syrup.
SE|Kanelbulle|sweet|30|65|SEK|Girella lievitata al burro e cannella.|Yeast bun with butter and cinnamon.
SE|Gravlax|savory|| |SEK|Salmone marinato con sale, zucchero e aneto.|Salmon cured with salt, sugar and dill.
SE|Raggmunk|savory|||SEK|Frittella di patate spesso con pancetta e confettura di mirtilli rossi.|Potato pancake with bacon and lingonberries.
SE|Prinsesstårta|sweet|||SEK|Torta a cupola di pan di Spagna, crema e marzapane verde.|Dome cake of sponge, custard and green marzipan.
DK|Frikadeller|savory|||DKK|Polpette danesi fritte, spesso con patate o cavolo.|Danish fried meatballs, often with potatoes or cabbage.
DK|Stegt flæsk|savory|||DKK|Maiale croccante con patate e salsa al prezzemolo.|Crisp pork with potatoes and parsley sauce.
DK|Wienerbrød|sweet|||DKK|Pasticceria danese a sfoglie di burro, ripiena di crema o marmellata.|Danish laminated pastry filled with custard or jam.
DK|Æbleskiver|sweet|||DKK|Frittelle dolci rotonde da servire con marmellata e zucchero.|Round sweet pancakes with jam and sugar.
NO|Fiskesuppe|savory|||NOK|Zuppa norvegese di pesce, spesso cremosa e con ortaggi.|Norwegian fish soup, often creamy with vegetables.
NO|Kjøttkaker|savory|||NOK|Polpette di carne con patate, salsa bruna e verdure.|Meat cakes with potatoes, brown gravy and vegetables.
NO|Skillingsboller|sweet|||NOK|Girelle dolci alla cannella, diffuse soprattutto a Bergen.|Cinnamon buns especially associated with Bergen.
NO|Krumkake|sweet|||NOK|Cialda sottile e croccante arrotolata a cono.|Thin crisp rolled cone wafer.
FI|Lohikeitto|savory|12|18|EUR|Zuppa cremosa finlandese di salmone, patate e aneto.|Finnish creamy salmon, potato and dill soup.
FI|Poronkäristys|savory|||EUR|Renna saltata servita con purè e mirtilli rossi.|Sautéed reindeer with mash and lingonberries.
FI|Korvapuusti|sweet|||EUR|Dolce lievitato finlandese alla cannella e cardamomo.|Finnish cinnamon and cardamom yeast bun.
FI|Mustikkapiirakka|sweet|||EUR|Crostata di mirtilli con ripieno cremoso.|Blueberry tart with creamy filling.
IS|Plokkfiskur|savory|||ISK|Piatto islandese di pesce e patate in salsa cremosa.|Icelandic fish and potato dish in cream sauce.
IS|Kjötsúpa|savory|||ISK|Zuppa di agnello con radici e verdure.|Lamb soup with root vegetables.
IS|Kleinur|sweet|||ISK|Dolci fritti a nodo, simili a ciambelle.|Twisted fried sweets resembling doughnuts.
EE|Verivorst|savory|||EUR|Sanguinaccio estone, servito tradizionalmente in inverno.|Estonian blood sausage, traditionally served in winter.
EE|Mulgipuder|savory|||EUR|Purè d’orzo e patate, talvolta con carne di maiale.|Barley and potato mash, sometimes with pork.
EE|Kohuke|sweet|||EUR|Snack dolce di formaggio fresco ricoperto di cioccolato.|Sweet curd snack coated in chocolate.
LV|Pīrāgi|savory|||EUR|Piccoli panini di pasta lievitata farciti con pancetta e cipolla.|Small yeast buns with bacon and onion filling.
LV|Sklandrausis|sweet|||EUR|Tortino di segale con ripieno di patate e carote, dolce e speziato.|Spiced rye tart filled with potato and carrot.
LT|Šaltibarščiai|savory|||EUR|Zuppa fredda rosa di barbabietola, kefir e cetriolo.|Pink cold beetroot, kefir and cucumber soup.
LT|Kugelis|savory|||EUR|Sformato al forno di patate grattugiate, spesso con pancetta.|Baked grated potato casserole, often with bacon.
LT|Šakotis|sweet|||EUR|Torta a forma di albero, cotta a strati su uno spiedo rotante.|Tree-shaped cake baked in layers on a rotating spit.
RO|Mici|savory|||RON|Piccoli cilindri di carne macinata grigliata, con senape.|Small grilled minced-meat rolls served with mustard.
RO|Ciorbă|savory|20|35|RON|Zuppa acidula di verdure o carne, con varianti regionali.|Sour vegetable or meat soup with regional variations.
RO|Papanași|sweet|25|40|RON|Frittelle di formaggio fresco con panna acida e marmellata.|Curd doughnuts served with sour cream and jam.
RO|Cozonac|sweet|||RON|Pane dolce lievitato farcito con cacao, noci o uvetta.|Sweet yeast bread with cocoa, nuts or raisins.
SK|Kapustnica|savory|5|9|EUR|Zuppa di crauti con funghi e talvolta salsiccia.|Sauerkraut soup with mushrooms and sometimes sausage.
SK|Pirohy|savory|8|14|EUR|Ravioli ripieni di patate o formaggio bryndza.|Dumplings filled with potato or bryndza cheese.
SK|Šúľance|sweet|||EUR|Gnocchetti allungati di patate con semi di papavero e zucchero.|Long potato dumplings with poppy seed and sugar.
BG|Shopska salata|savory|||EUR|Insalata di pomodoro, cetriolo e peperone con formaggio bianco grattugiato.|Tomato, cucumber and pepper salad with grated white cheese.
BG|Kebapche|savory|||EUR|Salsiccia di carne macinata senza budello, grigliata.|Skinless grilled minced-meat sausage.
BG|Tikvenik|sweet|||EUR|Sfoglia ripiena di zucca, zucchero e cannella.|Pastry filled with pumpkin, sugar and cinnamon.
RS|Sarma|savory|||RSD|Involtini di cavolo con ripieno di carne e riso.|Cabbage rolls filled with meat and rice.
RS|Gibanica|savory|||RSD|Pasta fillo a strati con uova e formaggio.|Layered phyllo pastry with eggs and cheese.
RS|Krofne|sweet|||RSD|Bomboloni fritti ripieni di confettura o crema.|Fried doughnuts filled with jam or custard.
BA|Ćevapi|savory|||BAM|Cilindretti di carne grigliata con somun, cipolle e kajmak.|Grilled minced-meat rolls with flatbread, onions and kajmak.
BA|Burek|savory|||BAM|Sfoglia sottile arrotolata intorno a un ripieno di carne.|Thin pastry rolled around a minced-meat filling.
BA|Tufahije|sweet|||BAM|Mele cotte ripiene di noci, servite con sciroppo.|Poached apples filled with walnuts and syrup.
ME|Cicvara|savory|||EUR|Piatto rustico di farina di mais e formaggio o kajmak.|Rustic cornmeal dish with cheese or kajmak.
ME|Priganice|sweet|||EUR|Pezzetti di pasta fritta da gustare con miele o formaggio.|Fried dough bites with honey or cheese.
MK|Šopska salata|savory|||MKD|Insalata di verdure fresche e formaggio bianco.|Fresh vegetable and white cheese salad.
MK|Tulumba|sweet|||MKD|Frittella a bastoncino imbevuta di sciroppo.|Ridged fried pastry soaked in syrup.
AL|Tavë kosi|savory|||ALL|Agnello al forno con yogurt, uova e riso.|Baked lamb with yogurt, eggs and rice.
AL|Trileçe|sweet|||ALL|Pan di Spagna imbevuto di latte, ricoperto di caramello.|Sponge cake soaked in milk with caramel topping.
XK|Pite|savory|||EUR|Torta di sfoglia ripiena di verdure, formaggio o carne.|Flaky pie filled with vegetables, cheese or meat.
XK|Bakllava|sweet|||EUR|Strati di pasta fillo, noci e sciroppo.|Phyllo layers with nuts and syrup.
MT|Fenek|savory|||EUR|Coniglio stufato alla maltese con pomodoro, aglio e aromi.|Maltese rabbit stew with tomato, garlic and herbs.
MT|Aljotta|savory|||EUR|Zuppa di pesce tradizionale, con pomodoro, aglio e riso.|Traditional fish soup with tomato, garlic and rice.
MT|Imqaret|sweet|||EUR|Rombi di pasta fritta, ripieni di datteri speziati.|Fried diamond pastries filled with spiced dates.
CH|Zürcher Geschnetzeltes|savory|25|45|CHF|Straccetti di vitello in salsa cremosa, spesso con rösti.|Sliced veal in creamy sauce, often with rösti.
CH|Fondue|savory|||CHF|Formaggio fuso da gustare con cubetti di pane.|Melted cheese served with cubes of bread.
CH|Raclette|savory|||CHF|Formaggio fuso raschiato sulle patate, con sottaceti.|Melted cheese scraped over potatoes with pickles.
CH|Engadiner Nusstorte|sweet|||CHF|Torta di frolla ripiena di noci e caramello.|Shortcrust tart filled with walnuts and caramel.
LU|Gromperekichelcher|savory|||EUR|Frittelle di patate grattugiate con cipolla e spezie.|Grated potato fritters with onion and herbs.
LU|Quetschentaart|sweet|||EUR|Crostata lussemburghese alle prugne.|Luxembourg plum tart.
CY|Souvla|savory|||EUR|Grossi pezzi di carne arrostiti lentamente allo spiedo.|Large cuts of meat slowly spit-roasted.
CY|Loukoumades|sweet|||EUR|Frittelline dolci in sciroppo o miele.|Small fried dough balls in syrup or honey.
TR|İskender kebap|savory|||TRY|Carne affettata su pane con pomodoro, yogurt e burro.|Sliced meat on bread with tomato, yogurt and butter.
TR|Simit|savory|||TRY|Pane ad anello ricoperto di sesamo.|Ring-shaped bread coated with sesame.
TR|Künefe|sweet|||TRY|Dolce caldo di fili di pasta con formaggio e sciroppo.|Warm shredded pastry with cheese and syrup.
TR|Baklava|sweet|||TRY|Sfoglie sottilissime ripiene di pistacchi o noci, con sciroppo.|Fine pastry layers with pistachios or walnuts and syrup.
UA|Varenyky|savory|||UAH|Ravioli ripieni di patate, formaggio o cavolo; anche dolci.|Dumplings filled with potato, cheese or cabbage, sometimes sweet.
UA|Syrnyky|sweet|||UAH|Frittelle dolci di formaggio fresco, con panna o confettura.|Sweet curd pancakes with sour cream or jam.
BY|Machanka|savory|||BYN|Salsa densa di carne da mangiare con frittelle o pane.|Thick meat sauce eaten with pancakes or bread.
BY|Syrniki|sweet|||BYN|Piccole frittelle di formaggio fresco.|Small sweet curd pancakes.
RU|Blini|savory|||RUB|Crespelle sottili servite con caviale, panna o ripieni vari.|Thin pancakes served with caviar, sour cream or fillings.
RU|Medovik|sweet|||RUB|Torta a molti strati di miele e crema.|Layered honey and cream cake.
GE|Khinkali|savory|||GEL|Grandi ravioli georgiani ripieni di carne e brodo.|Large Georgian dumplings filled with meat and broth.
GE|Churchkhela|sweet|||GEL|Noci su filo ricoperte di mosto d’uva addensato.|Nuts threaded on string and coated with thickened grape juice.
AM|Dolma|savory|||AMD|Foglie di vite o verdure farcite con carne e riso.|Vine leaves or vegetables stuffed with meat and rice.
AM|Gata|sweet|||AMD|Dolce armeno di pasta burrosa e ripieno zuccherato.|Armenian sweet buttery pastry with sugary filling.
AZ|Qutab|savory|||AZN|Piadina sottile ripiena di erbe o carne.|Thin flatbread filled with herbs or meat.
AZ|Şəkərbura|sweet|||AZN|Pasta dolce a mezzaluna, farcita di noci macinate.|Sweet crescent pastry filled with ground nuts.
MD|Plăcintă|savory|||MDL|Tortino di pasta con ripieno di formaggio, patate o cavolo.|Pastry pie filled with cheese, potatoes or cabbage.
MD|Cușma lui Guguță|sweet|||MDL|Dolce a forma di piramide con crespelle ripiene di ciliegie e crema.|Pyramid of cherry-filled crêpes with cream.
AD|Trinxat|savory|||EUR|Patate e cavolo schiacciati e rosolati, con pancetta.|Mashed potato and cabbage fried with bacon.
AD|Coca dolça|sweet|||EUR|Focaccia dolce tipica dei Pirenei.|Sweet flatbread traditional in the Pyrenees.
MC|Barbagiuan|savory|||EUR|Fagottino fritto monegasco ripieno di bietole e ricotta.|Monégasque fried parcel filled with chard and ricotta.
MC|Fougasse monégasque|sweet|||EUR|Dolce tradizionale profumato con fiori d’arancio e frutta secca.|Traditional sweet scented with orange blossom and nuts.
LI|Käsknöpfle|savory|||CHF|Gnocchetti al formaggio con cipolla arrostita.|Cheese dumplings with roasted onion.
LI|Ribel|savory|||CHF|Piatto di farina di mais o cereali, tostato in padella.|Cornmeal or grain dish toasted in a pan.
SM|Torta Tre Monti|sweet|||EUR|Dolce di cialde sovrapposte con ripieno di cacao e nocciole.|Layered wafers with cocoa and hazelnut filling.
`.trim().split('\n');
for(const row of EU_FOOD){let [cc,n,k,lo,hi,cur,it,en]=row.split('|');let f=COUNTRYFOOD[cc]??=[];let rec=[n,lo.trim()?+lo:null,hi.trim()?+hi:null,n,k,'',e5(it,en),cur];if(!f.some(x=>x[0]===n))f.push(rec);else{let x=f.find(x=>x[0]===n);if(x[1]==null&&rec[1]!=null){x[1]=rec[1];x[2]=rec[2];x[7]=cur}x[4]=k;x[6]=x[6]||rec[6]}if(!DISH_NOTES[n])DISH_NOTES[n]=e5(it,en)}
// Direct menu listings; original currency and exact amounts as published.
function euMenu(c,n,a,u,cur,items,phone='',desc=''){menu(c,n,a,u,items,phone,'restaurant',desc);MENUS[c].at(-1).currency=cur}
euMenu('Paris','Bouillon République','39 boulevard du Temple','https://bouillonlesite.com/cartes/republique-en.html','EUR',[['Soupe à l’oignon',3.9],['Bœuf bourguignon',12.4],['Steak frites',13.7],['Tarte Tatin',3.4]],'+33 1 42 59 69 31');
euMenu('Paris','Bouillon de Paris République', 'Paris','https://bouillondeparis.com/la-carte-bouillon-de-paris-a-republique/','EUR',[['Menu complet',30]]);

euMenu('Barcelona','Momo Avinyó','Barcelona, Barri Gòtic','https://momoavinyo.cat/es/menu','EUR',[['Pa amb tomàquet',4],['Tortilla de patatas',8],['Patatas bravas',8],['Bomba de la Barceloneta',5],['Arroz negro',23]]);
euMenu('Barcelona','La Gula','Barcelona','https://lagulabcn.com/wp-content/uploads/2026/06/GULA_CARTA-ESP.pdf','EUR',[['Pa amb tomàquet',2.8],['Croqueta de pollo (unidad)',2.5]]);
euMenu('Barcelona','Farro Platillos','Barcelona','https://farrobcn.com/nuestra-carta/','EUR',[['Bomba de la Barceloneta',5.9],['Patatas bravas',9.5],['Tortilla de patatas',11.5],['Pimientos del Padrón',4.5]]);
euMenu('Madrid','Café Comercial','Madrid','https://cafecomercialmadrid.com/wp-content/uploads/2025/09/BarraWeb-1.pdf','EUR',[['Bocadillo de calamares',7.5],['Paquito de cordero',8],['Flan',7]]);
euMenu('Wien','Fischerbräu','Wien 19','https://fischerbraeu.at/api/menu-pdf?lang=de','EUR',[['Wiener Schnitzel',25.5],['Rindsgulasch',19.5]]);
euMenu('Praha','Krčma','Kaprova, Praha 1','https://www.kaprovaosm.cz/en/kaprova/menu','CZK',[['Kulajda',129],['Guláš',299],['Svíčková',309],['Bramborák',169]]);
euMenu('Praha','Lokál Nad Stromovkou','Nad Královskou oborou 232/31','https://lokal-nadstromovkou.ambi.cz/en/menu/?id=11897','CZK',[['Guláš (pork and cabbage)',225],['Klobása na pivu',169]]);
euMenu('Ljubljana','Klobasarna','Ljubljana centro','https://www.moja-dejavnost.si/domaci-struklji-ljubljana-center/klobasarna','EUR',[['Štruklji (3)',6.5]]);
euMenu('Zagreb','La Štruk','Zagreb, città alta','https://www.lastruk.com/','EUR',[['Zagorski štrukli',11],['Juha od štrukli',6.5],['Kroštruklice',6]]);
euMenu('Budapest','LISZT','Budapest','https://lisztbudapest.hu/hungarian-restaurant/','HUF',[['Gulyás',4550],['Schnitzel',5750]]);
euMenu('Budapest','Retro Goulash House','Budapest centro','https://retrogoulashouse.hu/menu','HUF',[['Lángos',5990],['Bribacsa soup',6990]]);
euMenu('Berlin','Jules Verne','Berlin','https://jules-verne-berlin.de/en/','EUR',[['Berliner Currywurst',15.5],['Wiener Schnitzel',27.5]]);
euMenu('Amsterdam','De Hollandse Tulp','Leidsekruisstraat 18','https://dehollandse-tulp.nl/en','EUR',[['Bitterballen',8],['Stamppot',18],['Fries with bitterballen',11.5]],'+31 20 3419744');
euMenu('Amsterdam','The Pantry','Amsterdam centro','https://www.thepantry.nl/en/menu/','EUR',[['Bitterballen',8],['Chicken satay',22.5]]);
euMenu('Bruxelles','La Chaloupe d’Or','Grand-Place','https://www.restaurantlachaloupedor.be/en/menu/','EUR',[['Moules-frites',15.4],['Carbonnade flamande',20.5],['Gaufre de Bruxelles',7.5]]);
euMenu('Bruxelles','L’Ancien Bruxelles','Rue des Renards 32','https://ancienbruxelles.be/','EUR',[['Carbonnade flamande',22],['Vol-au-vent',21],['Gaufre',10]]);
euMenu('Athens','Callas Athens','Athens','https://callasathens.com/','EUR',[['Tzatziki',6],['Spanakopita',10],['Pastitsio',12],['Moussaka',13],['Gyros',15],['Souvlaki',14],['Baklava',9]]);
euMenu('Lisboa','Floresta do Cais do Sodré','Lisboa','https://florestadocaisdosodre.pt/','EUR',[['Pataniscas de bacalhau',13.9],['Salada de bacalhau com grão',10.5],['Carne de porco à Alentejana',19.9]]);
euMenu('Kraków','Bar Mleczny Pod Temidą','Grodzka 43','https://podtemida.pl/','PLN',[['Pierogi ruskie',31],['Pierogi z mięsem',33],['Barszcz czerwony',16.9]],'+48 12 4220874');
euMenu('Kraków','Bistro Bar Pod Aniołkami','Kraków','https://bistrobarpodaniolkami.pl/menu','PLN',[['Żurek',18],['Pierogi ruskie',32],['Placki ziemniaczane',22]]);
euMenu('Kraków','Ratuszowa','Rynek Główny 1','https://ratuszowakrakow.pl/en/menu','PLN',[['Pierogi ruskie',49]]);
euMenu('Warszawa','Gościniec Polskie Pierogi','Warszawa, più sedi','https://gosciniec.waw.pl/assets/menu/karta-menu.pdf','PLN',[['Pierogi (8 pezzi, 4,49 PLN al pezzo)',35.92]]);
euMenu('Dublin','Mulligan House','32 Dame Street','https://www.mulliganhouse.ie/menus/house.html','EUR',[['Beef and Guinness stew',18.8],['Fish and chips',19.8]]);
euMenu('London','The Fryer’s Delight','19 Theobalds Road, Holborn','https://thefryersdelight.co.uk/menu/','GBP',[['Cheese & onion pie',3.9],['Fish cake',4.9],['Peas',2.2]]);
euMenu('Stockholm','Brasserie Elverket','Linnégatan 69','https://www.brasserieelverket.se/wp-content/uploads/Meny-Kvall-host-2026-3.pdf','SEK',[['Köttbullar',255]]);
euMenu('København','NU&DA','Christianshavn','https://nuogda.com/en/smoerrebroed','DKK',[['Smørrebrød (chicken salad)',165],['Smørrebrød (beef tartare)',175]]);
euMenu('Helsinki','White Lady','Meilahti','https://whitelady.fi/english/','EUR',[['Lohikeitto (small)',12],['Lohikeitto (large)',18]]);
euMenu('Helsinki','Sea Horse','Helsinki','https://www.seahorse.fi/en/info/','EUR',[['Lohikeitto',16]]);
euMenu('Oslo','Kirkeristen Vertshus','Oslo','https://www.kirkeristenvertshus.no/meny','NOK',[['Dagens suppe',99],['Rekesmørbrød',285]]);
euMenu('Oslo','Dovrehallen','Storgata 22','https://dovrehallen.no/meny','NOK',[['Eisbein (Tuesday)',225],['Salt kjøtt og flesk',259]]);
euMenu('Tallinn','Munga Kelder','Tallinn Old Town','https://mungakelder.ee/en/our-menu/','EUR',[['Solyanka',10],['Pork roast with sauerkraut',15],['Baked pear',9]]);
euMenu('București','Restaurant Elena','București','https://restaurantelena.ro/en/meniu','RON',[['Sarmale',46],['Papanași',34.5],['Ciorbă de fasole',46]]);
euMenu('București','Ceaun','București','https://ceaun.ro/en/menu/','RON',[['Sarmale (vegan)',39],['Ciorbă',25],['Papanași',28],['Mămăligă',23]]);
euMenu('Bratislava','La Gunda','Staré Mesto','https://lagunda.sk/en/','EUR',[['Bryndzové halušky',12.9],['Jókai bean soup',7.5],['Daily lunch menu',8.9]]);
euMenu('Belgrade','Gradska','Belgrade','https://gradska.rs/en/menu/','RSD',[['Pljeskavica',1190],['Shepherd’s salad',430],['Gradska breakfast',630]]);
euMenu('Belgrade','Zlatar','Belgrade','https://www.restoranzlatar.com/en/jelovnik/','RSD',[['Mixed grill',1850],['Breakfast for two',1300]]);
euMenu('Zürich','Zunfthaus Zimmerleuten','Zürich','https://zunfthaus-zimmerleuten.ch/en/kueferstube-terrace/','CHF',[['Zürcher Geschnetzeltes',39.5],['Bratwurst',29],['Rösti',28]]);

const EU_LOCAL_RESTAURANTS={"Ljubljana":[["Druga Violina","Stari trg 21, 1000 Ljubljana, Slovenia","Restaurant",null,"","+386 820 52506",null,null],["KLOBASARNA, okrepčevalnica, Urban Logar s.p.","Ciril-Metodov trg 15, 1000 Ljubljana, Slovenia","Restaurant",null,"","+386 51 605 017",null,null]],"Piran":[["Čevabdžinica Sarajevo '84 - Piran","Tomšičeva ulica 43, 6330 Piran, Slovenia","Eastern European restaurant ·  Bar & grill",null,"","+386 592 35044",null,null],["Fritolin Pri Cantini","Prvomajski trg 10, 6330 Piran, Slovenia","Restaurant",null,"","+386 70 531 703",null,null],["Okrepčevalnica \"Cantina\", Robi Tomšič s.p.","Prvomajski trg 10, 6330 Piran, Slovenia","Restaurant",null,"","+386 5 673 32 75",null,null]],"Split":[["Fife","Trumbićeva obala 11, 21000, Split, Croatia","Croatian restaurant ·  Country food restaurant",null,"","+385 21 345 223",null,null],["Gostionica Apollo 11","Put Plokita 30, 21000, Split, Croatia","Restaurant",null,"","+385 21 533 665",null,null],["Kantun Paulina","Matošića ul. 1, 21000, Split, Croatia","Croatian restaurant ·  Bar",null,"","+385 21 395 973",null,null],["Restoran Index","Ul. Petra Svačića 8, 21000, Split, Croatia","Restaurant",null,"","+385 21 487 072",null,null]],"Rijeka":[["Spoon","Trg Julija Klovića 2, 51000, Rijeka, Croatia","Restaurant",null,"","+385 97 661 1443",null,null],["Buffet \"Cocco\"","Uski pro. 1, 51000, Rijeka, Croatia","Restaurant",null,"","+385 51 322 650",null,null],["Konoba \"Belveder\"","Laginjina ul. 42, 51000, Rijeka, Croatia","Restaurant",null,"","+385 99 603 3918",null,null],["Primorska konoba","Krojačka ul. 1, 51000, Rijeka, Croatia","Restaurant",null,"","+385 95 801 5246",null,null],["Bistro Mezanin","Ul. Nikole Tesle 1, 51000, Rijeka, Croatia","Bistro",null,"","+385 51 510 194",null,null]],"Valletta":[["Mina's","Shop 8 city gate, Ordinance, Valletta, Malta","Maltese restaurant ·  Beer garden",null,"","+356 9980 3396",null,null],["Museum Cafe","Melita St, Valletta, Malta","Restaurant",null,"","+356 2124 2833",null,null],["Ta Nenu Valletta","143 St Domnic Street, Valletta VLT 1605, Malta","Maltese restaurant",null,"","+356 2258 1535",null,null]],"Sarajevo":[["Aščinica Mošćanica","Paromlinska 37a, Sarajevo 71000, Bosnia & Herzegovina","Restaurant",null,"","+387 33 610-374",null,null],["Ascinica i buregdzinica KA","Aleja Lipa bb, Sarajevo 71000, Bosnia & Herzegovina","Eastern European restaurant",null,"","+387 62 772 602",null,null],["Domaća Kuhinja","Dolina 1, Sarajevo 71000, Bosnia & Herzegovina","Eastern European restaurant",null,"","+387 33 869-476",null,null]],"Tirana":[["“Tradita te Meri”","Rruga Qemal Stafa 58, Tiranë, Albania","Restaurant",null,"","+355 69 645 8722",null,null],["Gjelltore Dibra (Albanian Cuisine)","8RHF+GQQ, Rruga Xhoxhi Martini, Tiranë, Albania","Family restaurant ·  Restaurant",null,"","+355 69 868 3114",null,null],["Gjelltore SaUku - Traditional Albanian Cuisine","Rruga Xhoxhi Martini, Tiranë, Albania","Restaurant",null,"","+355 69 839 5871",null,null],["Shije Shpie","8R97+QXJ, Tiranë, Albania","Restaurant",null,"","+355 69 235 9579",null,null],["Restorant Kashta","Rruga Hoxha Tahsim, Tiranë, Albania","Restaurant",null,"","+355 69 467 0729",null,null],["Xheni","Rr. Sami Frashëri 6-17, Tiranë, Albania","Restaurant ·  Breakfast restaurant",null,"","+355 69 243 0001",null,null]],"Pristina":[["Tiptop","4 Agim Ramadani, Prishtinë 10000","Restaurant",null,"","",null,null],["Sabria","1 Fazli Grajqevci, Prishtinë 10000","Buffet restaurant",null,"","",null,null],["Restaurant \"OPOJA\"","Imzot Nikëprela, Prishtinë 10000","Restaurant",null,"","+383 44 175 761",null,null]],"Podgorica":[["Duhovni centar","27 Njegoševa, Podgorica 81000, Montenegro","Restaurant",null,"","+382 67 243 528",null,null],["Pod Volat","1 Trg Vojvode Bećira Osmanagića, Podgorica, Montenegro","Restaurant",null,"","+382 69 618 633",null,null]],"Skopje":[["Restaurant Kukja","Mirche Acev, Skopje 1000, North Macedonia","Restaurant",null,"","+389 71 204 140",null,null],["Frosina","Kiro Krstevski - Platnik 22, Skopje 1000, North Macedonia","Restaurant",null,"","+389 72 270 633",null,null]],"Vilnius":[["Canteen Broth","Jogailos g. 8, Vilnius, 01116 Vilniaus m. sav., Lithuania","Bistro",null,"","",null,null],["Valgykla Montuotojas","Naugarduko g. 34, Vilnius, 03230 Vilniaus m. sav., Lithuania","Lunch restaurant ·  Restaurant",null,"","+370 612 22346",null,null],["Canteen Albina","Slucko g. 3-2 aukštas, Vilnius, 09312 Vilniaus m. sav., Lithuania","Buffet restaurant ·  Restaurant",null,"","+370 612 65191",null,null],["Senolių tradicija","Gedimino pr. 17, Vilnius, 01103 Vilniaus m. sav., Lithuania","Buffet restaurant",null,"","+370 650 68515",null,null],["Žilvino Restoranas","Švitrigailos g. 26, Vilnius, 03230 Vilniaus m. sav., Lithuania","Restaurant ·  Cafeteria",null,"","+370 604 93927",null,null],["Bernelių Užeiga","Gedimino pr. 19, J. Lelevelio g. 6, Vilnius, Lithuania","Lithuanian restaurant",null,"","+370 663 60232",null,null]],"Riga":[["Vistiņas","Matīsa iela 32, Centra rajons, Rīga, LV-1001, Latvia","Bistro",null,"","",null,null],["Spināti un sviests","Miesnieku iela 10, Centra rajons, Rīga, LV-1050, Latvia","Lunch restaurant",null,"","+371 29 182 077",null,null],["LIDO Vērmanītis","Elizabetes iela 65, Centra rajons, Rīga, LV-1050, Latvia","Bistro ·  Restaurant",null,"","+371 28 661 642",null,null],["77 krēsli","Rātslaukums 1, Centra rajons, Rīga, LV-1050, Latvia","Buffet restaurant ·  Lunch restaurant",null,"","+371 26 593 668",null,null],["Perons Nr.1","Centrāltirgus iela 3-k-4, Latgales apkaime, Rīga, LV-1050, Latvia","Lunch restaurant",null,"","+371 20 500 511",null,null]],"Sofia":[["Veselata Gozba Restaurant","Sofia Center, ul. \"Petar Parchevich\" 29, 1000 Sofia, Bulgaria","Bulgarian restaurant",null,"","+359 2 980 1208",null,null],["Restaurant Bolyarite","Old City Center, ul. \"Graf Ignatiev\", 1000 Sofia, Bulgaria","Restaurant ·  Family restaurant",null,"","+359 2 986 1777",null,null],["Gozbi","Sofia Center, General Gurko St 7А, 1000 Sofia, Bulgaria","Bulgarian restaurant",null,"","+359 89 791 1928",null,null],["Bar & dinner Palomino","Sofia Center, ul. \"Tsar Asen\" 45, 1000 Sofia, Bulgaria","Bulgarian restaurant",null,"","+359 88 876 0006",null,null],["Bistro Lyubimoto","Sofia Center, ul. \"General Parensov\" 25, 1000 Sofia, Bulgaria","Bistro ·  Bulgarian restaurant",null,"","+359 88 487 2972",null,null]],"Bled":[["Gostilna Pri Planincu","Grajska cesta 8, 4260 Bled, Slovenia","Restaurant ·  Caterer",null,"","+386 4 574 16 13",null,null]],"Sevilla":[["Bar Kiko de la Chari","Calle Herbolarios, 17, Casco Antiguo, 41004 Sevilla, Spain","Bar & grill ·  Spanish restaurant",null,"","+34 954 21 51 77",null,null]],"Porto":[["Casa Expresso","Praça de Carlos Alberto 73, 4050-158 Porto, Portugal","Portuguese restaurant ·  Restaurant",null,"","+351 966 057 185",null,null],["Cana Verde","Rua dos Caldeireiros 121, 4050-140 Porto, Portugal","Portuguese restaurant ·  Restaurant",null,"","+351 961 346 030",null,null],["Murça No Porto","Rua da Alegria 44, 4000-041 Porto, Portugal","Restaurant",null,"","+351 22 200 8795",null,null],["O Buraco","R. do Bolhão 95, 4000-112 Porto, Portugal","Portuguese restaurant",null,"","+351 22 200 6717",null,null],["Tasquinha Zé Povinho","R. de Clemente Meneres nº36, 4050-201 Porto, Portugal","Restaurant",null,"","+351 22 093 9355",null,null],["Retiro da se","Tv. de São Sebastião 26, 4000-013 Porto, Portugal","Restaurant",null,"","+351 933 635 237",null,null]],"Nice":[["Chez Pipo","13 Rue Bavastro, 06300 Nice, France","Restaurant ·  Country food restaurant",null,"","+33 4 93 55 88 82",null,null]],"Valencia":[["El Trovador (València)","Carrer del Comte de Salvatierra, 34, L'Eixample, 46004 València, Valencia, Spain","Valencian restaurant ·  Spanish restaurant",null,"","+34 963 52 96 54",null,null]],"Granada":[["La Buena Vida","Calle almireceros 12, C. Almireceros, 7, 18010 Granada, Spain","Tapas bar",null,"","+34 654 63 57 97",null,null],["Morillo","Cta. de Gomérez, 20, Centro, 18009 Granada, Spain","Andalusian restaurant ·  Restaurant",null,"","+34 958 22 97 57",null,null],["Bar Rojo","C. Laurel de las Tablas, 10, Centro, 18002 Granada, Spain","Tapas bar ·  Bar",null,"","",null,null]],"Innsbruck":[["Gasthaus Steneck","Leopoldstraße 21, 6020 Innsbruck, Austria","Restaurant",null,"","+43 512 570539",null,null],["Stiftskeller","Stiftgasse 1/7, 6020 Innsbruck, Austria","Austrian restaurant ·  Restaurant",null,"","+43 512 570706",null,null],["Gasthaus Anich","Anichstraße 15, 6020 Innsbruck, Austria","Restaurant ·  Austrian restaurant",null,"","+43 512 570450",null,null]],"Lyon":[["Bouillon Maurice","33 Rue Tupin, 69002 Lyon, France","French restaurant ·  Bistro",null,"","+33 6 70 15 39 59",null,null],["Le Vieux Lyon","44 Rue Saint-Jean, 69005 Lyon, France","French restaurant",null,"","+33 4 78 42 48 89",null,null],["Comptoir Chabert","13 / 14 Quai Romain Rolland, 69005 Lyon, France","French restaurant",null,"","+33 4 78 42 99 65",null,null],["Chez Mounier","3 Rue des Marronniers, 69002 Lyon, France","French restaurant",null,"","+33 4 78 37 79 26",null,null],["Chez Hugon","12 Rue Pizay, 69001 Lyon, France","French restaurant",null,"","+33 4 78 28 10 94",null,null],["Bouillon Croix-Rousse","27 Pl. de la Croix-Rousse, 69004 Lyon, France","Restaurant ·  Bistro",null,"","+33 4 78 28 12 55",null,null]],"Marseille":[["L'Anse du Panier","18 Rue Jean François Leca, 13002 Marseille, France","Restaurant",null,"","+33 4 91 91 22 95",null,null],["L' Entre Deux","21 Rue Coutellerie, 13002 Marseille, France","Restaurant",null,"","+33 4 91 34 51 35",null,null]],"Brugge":[["Brasserie Medard","Sint-Amandsstraat 18, 8000 Brugge, Belgium","Brasserie ·  Restaurant",null,"","+32 50 34 86 84",null,null]],"Nicosia":[["Mathaios Restaurant","59F7+F54, Nicosia, Lefkosia 1011, Cyprus","Greek restaurant",null,"","+357 22 755846",null,null],["Evroulla","Stoa Klokkari, Nicosia, Lefkosia 1011, Cyprus","Greek restaurant ·  Family restaurant",null,"","+357 22 665346",null,null],["Ευφροσυνη Καφενείο","59C7+QX8, Nicosia, Lefkosia 1015, Cyprus","Cafe",null,"","+357 22 752918",null,null],["Το Μαειρκό της Μέντρης","Megaro Mitsi St, Nicosia, Lefkosia 1060, Cyprus","Restaurant",null,"","+357 99 149461",null,null],["To Anamma Traditional Restaurant","Ledra Street 89 Λευκωσία CY 1011, Ledras, Nicosia, Cyprus","Greek restaurant ·  Restaurant",null,"","+357 22 210200",null,null],["Ψησταριά ΉΛΙΟΣ","Kyrenias 123, Nicosia, Lefkosia 2122, Cyprus","Restaurant",null,"","+357 22 338285",null,null]],"Reykjavík":[["Múlakaffi","Hallarmúli, 108 Reykjavík, Iceland","Restaurant",null,"","+354 553 7737",null,null],["Svarta Kaffið","Laugavegur 54, 101 Reykjavík, Iceland","Icelandic restaurant ·  Soup restaurant",null,"","+354 551 2999",null,null],["Icelandic Street Food","Lækjargata 8, 101 Reykjavík, Iceland","Icelandic restaurant ·  Restaurant",null,"","+354 789 4600",null,null],["Café Loki","Lokastígur 28, 101 Reykjavík, Iceland","Icelandic restaurant ·  Restaurant",null,"","+354 466 2828",null,null],["101 Reykjavik Street Food","Skólavörðustígur 8, 101 Reykjavík, Iceland","Fish & chips restaurant ·  Icelandic restaurant",null,"","+354 851 9888",null,null]],"Salzburg":[["Wirtshaus zum Zirkelwirt | Salzburg Altstadt","Pfeifergasse 14, 5020 Salzburg, Austria","Austrian restaurant",null,"","+43 662 842796",null,null],["Cafe-Restaurant Nussbaumer","Festungsgasse 2, 5020 Salzburg, Austria","Austrian restaurant",null,"","+43 662 845218",null,null],["Gasthof Alter Fuchs","Linzer G. 47-49, 5020 Salzburg, Austria","Austrian restaurant",null,"","+43 662 882022",null,null]],"Graz":[["Pichlmaier's Wirtshaus","Burggasse 10, 8010 Graz, Austria","Restaurant ·  Austrian restaurant",null,"","+43 316 840233",null,null],["Gamlitzer Weinstube","Mehlpl. 4, 8010 Graz, Austria","Austrian restaurant",null,"","+43 316 828760",null,null],["der Marktgraf","Lendpl. Stand, 8020 Graz, Austria","Austrian restaurant",null,"","+43 650 3924666",null,null]],"Luxembourg":[["Café-Restaurant Um Dierfgen","6 Cote d'Eich, 1450 Ville-Haute Luxembourg","Central European restaurant",null,"","+352 22 61 41",null,null]],"Bern":[["Speiseanstalt der Untern Stadt Bern","Junkerngasse 30, 3011 Bern, Switzerland","Restaurant",null,"","+41 31 311 24 65",null,null]],"Istanbul":[["Buyruk Esnaf Lokantası | 1980'den Bugüne | Lezzet Adresi | Osmanlı Mutfağı | Sirkeci Lokanta","Hoca Paşa, Hocapaşa Camii Sok. No:12 D:12, 34112 Fatih/İstanbul, Türkiye","Restaurant",null,"","+90 542 118 00 37",null,null],["Özen Lokanta","Süleymaniye, Mimar Sinan Cd. No:3, 34116 Fatih/İstanbul, Türkiye","Restaurant ·  Mediterranean restaurant",null,"","+90 212 512 64 42",null,null],["Ziya Baba Türk Mutfağı Slow food Kebap Dürüm Anatolian brekfast Cheap food Helal food A","Küçük Ayasofya, Kadırga Limanı Cd. No:136, 34122 Fatih/İstanbul, Türkiye","Turkish restaurant",null,"","+90 538 468 57 92",null,null],["Doydukmu Ev Yemekleri","Molla Fenari, İskender Boğazı Sk., 34120 Fatih/İstanbul, Türkiye","Restaurant",null,"","+90 531 891 82 83",null,null],["Meydan Börek","Cankurtaran, Cankurtaran Meydanı Sk. No:11, 34122 Fatih/İstanbul, Türkiye","Turkish restaurant ·  Pie shop",null,"","+90 539 306 81 29",null,null],["Rumeli Vatan Lokantası","Alemdar, Molla Fenari Sok. No:8, 34110, 34110 Fatih/İstanbul, Türkiye","Restaurant",null,"","+90 212 522 98 08",null,null]],"Dubrovnik":[["Buffet Škola","Antuninska ul. 1, 20000, Dubrovnik, Croatia","Sandwich shop",null,"","+385 20 321 096",null,null],["TABAK, UGOSTITELJSKI OBRT, VL. DARIO ŽITNIK","Vukovarska ul. 34, 20000, Dubrovnik, Croatia","Barbecue restaurant",null,"","+385 20 357 242",null,null]],"Edinburgh":[["Snax Cafe","Guildford Arms, 15-17 W Register St, Edinburgh EH2 2AA, United Kingdom","Cafe ·  Breakfast restaurant",null,"","+44 131 557 8688",null,null]]};
for(const [c,rs] of Object.entries(EU_LOCAL_RESTAURANTS)){if(INFO[c]){INFO[c].restaurants??=[];for(const r of rs)if(!INFO[c].restaurants.some(x=>x[0]===r[0]))INFO[c].restaurants.push(r)}}

const EU_CITY_FOOD=`
Marseille|Bouillabaisse|savory|Zuppa provenzale di pesci di scoglio con crostini e rouille; prezzo secondo pescato.|Provençal rock-fish soup with croutons and rouille.
Marseille|Navettes|sweet|Biscotti a barchetta profumati all’acqua di fiori d’arancio.|Boat-shaped orange blossom biscuits.
Nice|Socca|savory|Sottile focaccia di farina di ceci cotta ad alta temperatura.|Thin chickpea flour flatbread baked at high heat.
Nice|Salade niçoise|savory|Insalata con pomodoro, tonno o acciughe, olive e uovo.|Tomato, tuna or anchovy, olive and egg salad.
Lyon|Quenelle de brochet|savory|Gnoccone di pesce di luccio servito con salsa cremosa.|Pike dumpling served with a creamy sauce.
Lyon|Tarte aux pralines|sweet|Crostata rosa con praline di mandorle e crema.|Pink almond-praline cream tart.
Edinburgh|Haggis|savory|Piatto scozzese di frattaglie ovine, avena e spezie, con rape e patate.|Scottish minced offal, oats and spices, with turnip and potato.
Edinburgh|Cullen skink|savory|Zuppa scozzese cremosa di eglefino affumicato, patate e cipolla.|Scottish smoked haddock, potato and onion soup.
Edinburgh|Cranachan|sweet|Dessert scozzese con panna, avena tostata, lamponi e miele.|Scottish dessert with cream, toasted oats, raspberries and honey.
Bled|Blejska kremšnita|sweet|La torta alla crema tipica di Bled, con crema pasticcera e panna tra due sfoglie.|Bled’s signature puff pastry with custard and cream.
Piran|Fritto misto adriatico|savory|Pesce minuto e calamari fritti, secondo il pescato locale.|Mixed fried small Adriatic fish and squid.
Piran|Fuži al tartufo|savory|Pasta istriana arrotolata con tartufo, burro e formaggio.|Istrian rolled pasta with truffle, butter and cheese.
Pula|Istarski fuži|savory|Pasta istriana corta, spesso con sughi di carne o tartufo.|Short Istrian pasta, often with meat or truffle sauce.
Rijeka|Škampi na buzaru|savory|Scampi dell’Adriatico con aglio, prezzemolo, pomodoro e vino.|Adriatic langoustines with garlic, parsley, tomato and wine.
Split|Soparnik|savory|Sfoglia dalmata sottile ripiena di bietole, aglio e olio.|Thin Dalmatian pastry filled with chard, garlic and olive oil.
Dubrovnik|Rožata|sweet|Budino simile al crème caramel, tradizionale di Dubrovnik.|Dubrovnik caramel custard.
Porto|Francesinha|savory|Ricco panino portuense con carni, formaggio fuso e salsa.|Porto sandwich of meats, melted cheese and sauce.
Porto|Tripas à moda do Porto|savory|Trippa cotta con fagioli bianchi, salsiccia e spezie.|Porto tripe stew with white beans and sausage.
Sevilla|Espinacas con garbanzos|savory|Spinaci e ceci con cumino, aglio e spezie, classico delle tapas.|Spinach and chickpeas with cumin, garlic and spices.
Sevilla|Torrijas|sweet|Fette di pane imbevute, fritte e zuccherate, spesso con cannella.|Soaked, fried sweet bread slices, often cinnamon-flavoured.
Granada|Tortilla del Sacromonte|savory|Frittata tradizionale granadina con frattaglie, secondo la ricetta.|Traditional Granada omelette with offal.
Granada|Piononos|sweet|Dolcetti di Santa Fe, arrotolati, imbevuti e ricoperti di crema bruciata.|Santa Fe rolled, syrup-soaked cakes with caramelised custard.
Valencia|Horchata con fartons|sweet|Bevanda di chufa con dolce lievitato allungato da intingere.|Tiger nut drink served with elongated sweet yeast buns.
Valencia|Paella valenciana|savory|La versione tradizionale valenciana combina riso, pollo, coniglio e legumi.|Traditional Valencian rice with chicken, rabbit and beans.
Munich|Schweinshaxe|savory|Stinco di maiale arrosto con crosta croccante e contorni bavaresi.|Roast pork knuckle with crackling and Bavarian sides.
Salzburg|Salzburger Nockerl|sweet|Soufflé dolce con tre montagnole, servito appena cotto.|Sweet soufflé shaped like three hills, served freshly baked.
Innsbruck|Tiroler Gröstl|savory|Saltato tirolese di patate e carne, spesso con uovo al tegamino.|Tyrolean potato and meat fry-up, often topped with egg.
Innsbruck|Kiachl|sweet|Frittella tirolese lievitata, servita con composta o crauti secondo variante.|Tyrolean fried yeast dough, served with jam or sauerkraut.
Graz|Steirischer Backhendlsalat|savory|Pollo fritto con insalata e olio di semi di zucca stiriano.|Fried chicken salad with Styrian pumpkin seed oil.
Brugge|Waterzooi|savory|Zuppa-stufato fiammingo cremoso con pollo o pesce e ortaggi.|Creamy Flemish chicken or fish stew with vegetables.
Riga|Rupjmaizes kārtojums|sweet|Dessert a strati di pane di segale, panna e confettura.|Layered rye bread, cream and jam dessert.
Tallinn|Kama|sweet|Farine tostate locali miscelate con kefir o yogurt e spesso frutti di bosco.|Toasted local grain flour mixed with kefir or yogurt and berries.
Vilnius|Šaltibarščiai|savory|Zuppa fredda di barbabietola, kefir e cetriolo, spesso con patate.|Cold beetroot, kefir and cucumber soup, often with potato.
Tirana|Fërgesë|savory|Piatto cremoso di peperone, pomodoro e formaggio, tipico di Tirana.|Creamy pepper, tomato and cheese dish associated with Tirana.
Sarajevo|Sarajevski ćevapi|savory|Ćevapi serviti nel somun con cipolla e, a scelta, kajmak.|Sarajevo grilled meat rolls in somun flatbread with onions and optional kajmak.
Valletta|Ftira|savory|Pane maltese spesso farcito con tonno, pomodoro, olive e capperi.|Maltese bread often filled with tuna, tomatoes, olives and capers.
Nicosia|Halloumi alla griglia|savory|Formaggio cipriota scaldato alla piastra, dalla superficie dorata.|Pan-grilled Cypriot cheese with a golden crust.
`.trim().split('\n');
for(const row of EU_CITY_FOOD){let [c,n,kind,it,en]=row.split('|');c=EU_ALIAS[c]||c;if(!INFO[c])continue;let f=INFO[c].food??=[];let country=COUNTRYFOOD[EU_CC[c]]?.find(x=>x[0]===n);let data=country?[...country]:[n,null,null,n,kind,'',e5(it,en)];data[6]=e5(it,en);if(!f.some(x=>x[0]===n))f.push(data);}
euMenu('Dubrovnik','Konoba Bonaca','Dubrovnik','https://bonacadubrovnik.com/menu/','EUR',[['Fried small fish with chips',14],['Sea bream or sea bass fillet',22]]);
// Actual restaurant names published by operators, including those with no online price.
const EU_DIRECT_REST=[
['Ljubljana','Gostilna Šestica','Ljubljana','Cucina slovena','https://sestica.si/jedilni-list/'],
['Wien','Lindenkeller','Wien','Tafelspitz, schnitzel','https://lindenkeller-wien.at/en/karte'],
['Praha','Baráčnická rychta','Malá Strana, Praha','Guláš, arrosto, knedlíky','https://www.baracnickarychta.cz/en/menu.html'],
['Berlin','Restauration 1840','Hackescher Markt','Currywurst, cucina berlinese','https://www.berlin-1840.de/en/menu/'],
['Lisboa','Taberna Tuga','Rua de São Paulo 26','Bacalhau, petiscos','https://tabernatuga.pt/en/menu'],
['Oslo','Restaurant Schrøder','Oslo','Cucina norvegese','https://www.xn--restaurant-schrder-u4b.no/english/'],
['Stockholm','Ruben','Malmskillnadsgatan 29','Köttbullar, pranzo','https://rubenrestaurang.se/en/menu'],
['Copenhagen','Café Oscar','Bredgade 58','Smørrebrød','https://www.cafeoscar.dk/en/smorrebrod/'],
['Valletta','Galea’s Kitchen','Valletta','Aljotta, fenek','https://www.galeaskitchen.com/menu'],
['Athens','Arcadia','Acropoli, Athens','Moussaka, souvlaki','https://greektaverna.gr/en/menu-arcadia/'],
['Sarajevo','Ćevabdžinica Zmaj Stanica','Sarajevo','Ćevapi','https://zmajcevabdzinica.ba/'],
['Edinburgh','Auld Hundred','Edinburgh','Cucina da pub scozzese','https://auldhundrededinburgh.com/menus/'],
['Dubrovnik','Pjatanca','Dubrovnik','Peka, pesce','https://www.pjatanca.hr/menu'],
['Zürich','Le Dézaley','Zürich','Fondue, specialità vaudesi','https://le-dezaley.ch/english/menu-en']
];
for(const [city,n,a,cu,u] of EU_DIRECT_REST){let c=EU_ALIAS[city]||city;if(INFO[c]){INFO[c].restaurants??=[];if(!INFO[c].restaurants.some(x=>x[0]===n))INFO[c].restaurants.push([n,a,cu,null,u,'',null,null])}}
