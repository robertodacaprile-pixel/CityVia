/* Original editorial supplement: menus are dated snapshots, not guarantees. */
const MENUS={}, TICKETS={}, DISH_NOTES={};
function menu(c,n,a,u,items,phone='',kind='restaurant',desc=''){(MENUS[c]??=[]).push({name:n,address:a,url:u,items,phone,kind,desc})}
function ticket(c,n,price,url,access=''){(TICKETS[c]??={})[n]={price,url,access}}
function dish(n,it,en,de,es,fr){DISH_NOTES[n]=[it,en,de,es,fr]}
menu('Trieste','Buffet da Pepi','Via Cassa di Risparmio 3','https://www.buffetdapepi1897.it/il-men%C3%B9',[['Jota triestina',9],['Caldaia mista',11],['Porcina',9],['Patate in tecia',6],['Liptauer',7],['Baccalà mantecato',7],['Prosciutto cotto Praga',8]],'+39 040 366858','restaurant','Buffet storico, bolliti di maiale e cucina asburgica.');
menu('Trieste','Geco Pub','Via del Ponte 6/A','https://www.gecopub.it/',[['Jota triestina',10],['Gnocchi con gulasch',18],['Fusi al refosco, salsiccia e porcini',16]],'+39 040 0640335','restaurant','Ristopub vicino a Piazza Unità, cucina triestina e gnocchi.');
menu('Trieste','Al Barattolo','Trieste, centro','https://albarattolo.it/',[['Gulasch con polenta',16],['Gnocchi alla busara',18],['Cozze marinate',12],['Pizza Margherita regina',10],['Lasagna al ragù',12]],'','restaurant','Pizzeria e ristorante, piatti di mare e cucina locale.');
menu('Roma','MICRO Trattoria (Mercato Trionfale)','Box 49, Via Andrea Doria / Via Candia','https://microtrattoria.com/',[['Carbonara (small)',6.9],['Carbonara (large)',9.9],['Cacio e pepe (small)',6.9],['Amatriciana (large)',9.9],['Baccalà alla romana',15]],'','restaurant');
menu('Roma','Trattoria Sapori di casa','Roma','https://www.trattoriasaporidicasa.it/menu-ristorante.php?i=MenuCompleto',[['Carbonara',11],['Amatriciana',11],['Pizza bianca',5],['Fritto misto',13]]);
menu('Roma','Bottega Trattoria De Santis','Roma','https://www.bottegatrattoriadesantis.it/menu/',[['Carbonara',13],['Trippa alla romana',12],['Cheesecake ricotta e visciole',8]]);
menu('Roma','Dal Bistroso','Via Antoniotto Usodimare 16','https://www.dalbistrosotrattoria.it/dal-bistroso-trattoria-garbatella-roma-menu-a-la-carte/',[['Carbonara',12],['Straccetti rucola e parmigiano',14],['Verdura di stagione',5]]);
menu('Firenze','Trattoria Nella','Firenze','https://trattorianella.com/trattoria-nella-il-menu/',[['Ribollita',10],['Pappa al pomodoro',10],['Trippa alla fiorentina',12],['Crostini toscani',6],['Panna cotta',6]]);
menu('Firenze','Trattoria Dante','Piazza Nazario Sauro 12r','https://www.trattoriadante.com/menu.html',[['Ribollita',6.5],['Tortelloni mugellani',9],['Antipasto toscano',9]],'+39 055 219219');
menu('Firenze','Trattoria Giovanni',"Via Sant’Agostino 38r",'https://trattoriagiovanni.it/menu.php',[['Ribollita',13],['Pici al ragù',15],['Torta di mele e noci',8]],'+39 055 0880671');
menu('Bologna','Trattoria Da Vito','Via Mario Musolesi 9','https://trattoriadavito.com/menu',[['Tortelloni di zucca',10],['Tortelloni ricotta e spinaci',10],['Tagliatelle Paolo',9],['Spezzatino con piselli',10]]);
menu('Bologna','Rosteria Luciano','Centro storico','https://www.rosterialucianobologna.it/menu/',[['Tortellini in brodo',17],['Tagliatelle al ragù',16],['Balanzoni',17]]);
menu('Bologna','Le Moline','Bologna centro','https://lemoline.it/menu',[['Mortadella con tigelle',8],['Balanzoni',14.9],['Cotoletta alla bolognese',19.9],['Tiramisù',6]]);
menu('Milano','Trattoria Pizzeria 76','Via Mecenate 76','https://www.trattoriapizzeria76.com/menu',[['Primo del giorno (pranzo)',7],['Secondo del giorno (pranzo)',9],['Contorno del giorno (pranzo)',3]],'+39 02 09949271');
menu('Napoli','Bella Napoli Centro','Napoli centro','https://www.bellanapolicentro.it/',[['Marinara',7],['Bufalina',10],['Pizza salsiccia e friarielli',11]]);
menu('Venezia','Bacaro Ae Bricoe','Venezia','https://www.bacaroaebricoe.com/carta.html',[['Brioche',2]],'','restaurant');
menu('Venezia','Cantina Do Spade','Rialto','https://www.cantinadospade.com/',[['Baccalà mantecato con polenta',16],['Sarde in saor',17],['Bigoli in salsa',16],['Fegato alla veneziana',17]]);
ticket('Trieste','Castello di San Giusto','€6 / €4','https://www.comune.trieste.it/it/vivere-il-comune-227106/luoghi-227107/castello-di-san-giusto-217928');
ticket('Trieste','Museo Revoltella','€8 / €6','https://museorevoltella.it/nuove-tariffe/','discount');
ticket('Trieste','Grotta Gigante','€15 / €12','https://www.grottagigante.it/en/price-list/');
ticket('Trieste','Risiera di San Sabba','€0','https://risierasansabba.it/','free');
ticket('Trieste','Castello di Miramare','€15*','https://miramare.cultura.gov.it/acquista/','discount');
ticket('Roma','Pantheon','€7','https://direzionemuseiroma.cultura.gov.it/pantheon/','discount');
ticket('Roma','Colosseo','€18*','https://colosseo.it/orari-e-biglietti/','discount');
/* Dish descriptions, ingredients and cultural context. */
dish('Caldaia mista','Bollito di diversi tagli di maiale, servito caldo con cren, senape e pane; classico dei buffet triestini.','Mixed boiled pork cuts served hot with horseradish, mustard and bread.','Gemischtes gekochtes Schweinefleisch mit Meerrettich, Senf und Brot.','Distintos cortes de cerdo cocido con rábano picante, mostaza y pan.','Assortiment de porc bouilli chaud, raifort, moutarde et pain.');
dish('Sardoni impanati','Acciughe dell’Adriatico aperte, impanate e fritte fino a diventare dorate; spesso un antipasto.','Adriatic anchovies, opened, breaded and fried until golden.','Panierte, goldbraun gebratene Adriatische Sardellen.','Anchoas del Adriático abiertas, empanadas y fritas.','Anchois de l’Adriatique ouverts, panés et frits.');
dish('Sardoni in savor','Acciughe fritte marinate con cipolle e aceto; il riposo rende il piatto agrodolce.','Fried anchovies marinated with onions and vinegar for a sweet-sour flavour.','Gebratene Sardellen, mit Zwiebeln und Essig mariniert.','Anchoas fritas marinadas con cebollas y vinagre.','Anchois frits marinés aux oignons et au vinaigre.');
dish('Pedoci alla scotadeo','Cozze cotte rapidamente a fuoco vivo, spesso con aglio, prezzemolo e vino bianco.','Mussels cooked quickly over high heat, often with garlic, parsley and white wine.','Muscheln kurz bei hoher Hitze mit Knoblauch, Petersilie und Wein gegart.','Mejillones cocidos rápidamente con ajo, perejil y vino blanco.','Moules cuites rapidement avec ail, persil et vin blanc.');
dish('Gulasch con gnocchi di pane','Stufato di manzo, cipolle e paprika, accompagnato da gnocchi di pane che raccolgono il sugo.','Beef, onion and paprika stew with bread dumplings.','Rindergulasch mit Zwiebeln, Paprika und Semmelknödeln.','Estofado de ternera, cebolla y pimentón con albóndigas de pan.','Ragoût de bœuf aux oignons et paprika, servi avec quenelles de pain.');
dish('Patate in tecia','Patate cotte e poi schiacciate in padella con cipolla e grasso di cottura, dorate e saporite.','Boiled potatoes crushed and fried with onion until golden.','Gekochte Kartoffeln, mit Zwiebeln zerdrückt und goldbraun gebraten.','Patatas cocidas, aplastadas y doradas con cebolla.','Pommes de terre écrasées et dorées à la poêle avec oignon.');
dish('Ljubljanska','Cotoletta ripiena di prosciutto e formaggio, impanata e fritta; di influenza slovena.','Breaded cutlet stuffed with ham and cheese; Slovenian influence.','Paniertes Schnitzel mit Schinken und Käse gefüllt.','Escalope empanado relleno de jamón y queso.','Escalope panée farcie de jambon et fromage.');
dish('Liptauer','Crema di formaggio speziata con paprika, tipica della tradizione mitteleuropea; da spalmare sul pane.','Paprika-spiced cheese spread, served on bread.','Würziger Käseaufstrich mit Paprika.','Crema de queso con pimentón para untar en pan.','Tartinade de fromage épicée au paprika.');
dish('Pinza triestina','Pane dolce lievitato profumato agli agrumi, tradizionale a Pasqua; si riconosce dai tagli in superficie.','Sweet citrus-scented Easter bread with cuts on its crust.','Süßes Oster-Hefegebäck mit Zitrusaroma und eingeschnittener Kruste.','Pan dulce de Pascua con aroma de cítricos.','Pain brioché de Pâques parfumé aux agrumes.');
dish('Favette triestine','Piccoli dolcetti di mandorle, zucchero e albumi, tradizionalmente di tre colori per la ricorrenza dei defunti.','Small almond, sugar and egg-white sweets, traditionally in three colours.','Kleine Mandelplätzchen aus Zucker und Eiweiß, traditionell dreifarbig.','Dulces pequeños de almendra, azúcar y clara, tradicionalmente de tres colores.','Petites douceurs aux amandes, sucre et blancs d’œuf, traditionnellement tricolores.');
dish('Strudel di mele','Sfoglia sottile arrotolata con mele, uvetta, cannella e pangrattato; caldo o freddo.','Thin pastry rolled around apples, raisins, cinnamon and breadcrumbs.','Dünner Teig mit Äpfeln, Rosinen, Zimt und Semmelbröseln.','Masa fina enrollada con manzanas, pasas, canela y pan rallado.','Pâte fine roulée aux pommes, raisins, cannelle et chapelure.');
dish('Strucolo de pomi','Rotolo di pasta con mele e cannella; nome locale dello strudel, con varianti di impasto e cottura.','Local name for apple strudel, with variations in dough and preparation.','Lokale Bezeichnung für Apfelstrudel mit verschiedenen Teigvarianten.','Nombre local del strudel de manzana, con variantes de masa.','Nom local du strudel aux pommes, avec différentes pâtes.');
dish('Rigojancsi','Dolce ungherese a quadrotti con pan di Spagna al cacao e mousse al cioccolato.','Hungarian chocolate sponge squares filled with chocolate mousse.','Ungarische Schokoladenbiskuitwürfel mit Schokoladenmousse.','Cuadrados de bizcocho de cacao con mousse de chocolate.','Carrés de génoise au cacao garnis de mousse au chocolat.');
dish('Dobos','Torta ungherese a più strati, con crema al cioccolato e disco di caramello croccante.','Hungarian layered chocolate cream cake with a crisp caramel top.','Ungarische Schichttorte mit Schokoladencreme und Karamelldecke.','Tarta húngara de capas con crema de chocolate y caramelo crujiente.','Gâteau hongrois à étages, crème chocolat et caramel croquant.');
dish('Sacher','Torta al cioccolato con confettura di albicocche e glassa fondente, di origine viennese.','Viennese chocolate cake with apricot jam and chocolate glaze.','Wiener Schokoladentorte mit Marillenmarmelade und Schokoglasur.','Tarta vienesa de chocolate con mermelada de albaricoque y cobertura.','Gâteau viennois au chocolat, confiture d’abricot et glaçage.');
dish('Torta Rigo / Pischinger','Dolci di pasticceria mitteleuropea: il Rigo è al cacao, il Pischinger alterna cialde e crema al cioccolato.','Central European pastries: Rigo is chocolate sponge, Pischinger layers wafers and chocolate cream.','Mitteleuropäisches Gebäck: Rigo aus Schokobiskuit, Pischinger aus Waffeln und Schokolade.','Pasteles centroeuropeos de chocolate: bizcocho Rigo y obleas Pischinger.','Pâtisseries d’Europe centrale : génoise chocolat Rigo et gaufrettes Pischinger.');
/* Regional dishes, original concise Italian/English descriptions. */
const REG_DISH_TEXT=`
Torta al testo|Focaccia umbra cotta su una piastra, farcita con salumi, formaggio o verdure.|Umbrian flatbread cooked on a hot plate, filled with cold cuts, cheese or vegetables.
Strangozzi|Pasta lunga umbra, spesso con tartufo nero o sugo di pomodoro.|Long Umbrian pasta, often with black truffle or tomato sauce.
Torcolo di San Costanzo|Ciambella lievitata perugina con canditi, uvetta, pinoli e anice.|Perugian ring cake with candied fruit, raisins, pine nuts and anise.
Rocciata|Sfoglia arrotolata con mele, noci, uvetta e spezie.|Rolled pastry with apples, nuts, raisins and spices.
Pasta al tartufo|Pasta con tartufo grattugiato, olio o burro, profumo intenso.|Pasta with shaved truffle, oil or butter.
Olive all'ascolana|Olive verdi grandi farcite con carne, impanate e fritte.|Large green olives filled with meat, breaded and fried.
Vincisgrassi|Pasta al forno marchigiana a strati con ragù ricco e besciamella.|Marchigian layered baked pasta with rich meat sauce and béchamel.
Cicerchiata|Palline fritte unite da miele, tipiche del Carnevale.|Small fried dough balls bound with honey, a Carnival sweet.
Ciambellone marchigiano|Dolce soffice da colazione, spesso aromatizzato con limone.|Soft breakfast cake, often lemon-scented.
Brodetto|Zuppa adriatica di pesce con pomodoro o aceto secondo il porto.|Adriatic fish stew with tomato or vinegar depending on the port.
Carbonara|Pasta con guanciale rosolato, uovo, pecorino romano e pepe; la crema nasce dall’emulsione.|Pasta with cured pork cheek, egg, Pecorino Romano and pepper.
Supplì|Crocchetta di riso al pomodoro e ragù con cuore filante di mozzarella.|Fried tomato rice croquette with molten mozzarella inside.
Cacio e pepe|Pasta mantecata con pecorino romano e pepe nero.|Pasta emulsified with Pecorino Romano and black pepper.
Maritozzo|Panino dolce romano morbido, spesso tagliato e farcito di panna montata.|Soft Roman sweet bun filled with whipped cream.
Crostata ricotta e visciole|Frolla ripiena di ricotta e amarene visciole, tipica della tradizione ebraico-romana.|Roman Jewish-style pastry filled with ricotta and sour cherries.
Carciofi alla giudia|Carciofo romano fritto intero, con foglie croccanti.|Whole Roman artichoke deep-fried until crisp.
Arrosticini|Spiedini di carne ovina grigliati, piccoli e saporiti.|Small grilled skewers of sheep meat.
Maccheroni alla chitarra|Pasta quadrata ottenuta con la chitarra, spesso con ragù.|Square-cut pasta made with a stringed tool and served with ragù.
Parrozzo|Dolce abruzzese di mandorle e semolino coperto di cioccolato.|Abruzzo almond and semolina cake with chocolate coating.
Ferratelle|Cialde cotte in un ferro decorato, morbide o croccanti.|Waffles cooked in a patterned iron, soft or crisp.
Scrippelle 'mbusse|Crespelle sottili con pecorino immerse in brodo caldo.|Thin cheese-filled crêpes served in hot broth.
Cavatelli|Piccoli incavi di pasta di semola, con sughi di verdure o carne.|Small hollowed semolina pasta with vegetable or meat sauce.
Pampanella|Maiale marinato con aglio e peperoncino e cotto lentamente.|Pork seasoned with garlic and chilli, slow-cooked.
Mostaccioli molisani|Biscotti speziati al mosto o al miele, spesso glassati.|Spiced biscuits made with must or honey, often glazed.
Cancelle|Cialde dolci tradizionali cotte tra piastre metalliche.|Traditional sweet waffles cooked between metal plates.
Cavatelli al ragù|Cavatelli di grano duro con sugo di carne a lunga cottura.|Durum wheat cavatelli with slow-cooked meat sauce.
Pizza napoletana|Disco di impasto morbido con cornicione, cotto ad alta temperatura; Margherita con pomodoro, mozzarella e basilico.|Soft pizza with raised crust, baked at high temperature; Margherita has tomato, mozzarella and basil.
Sfogliatella|Pasticcino campano ripieno di semolino, ricotta e agrumi canditi.|Campanian pastry filled with semolina, ricotta and candied citrus.
Pastiera napoletana|Crostata pasquale di grano cotto, ricotta e fiori d’arancio.|Easter tart with cooked wheat, ricotta and orange blossom.
Babà|Dolce lievitato spugnoso imbevuto di sciroppo al rum.|Spongy yeast cake soaked in rum syrup.
Sfogliatella riccia|Guscio di sfoglie croccanti sovrapposte, ripieno di ricotta e semolino.|Crisp layered pastry filled with ricotta and semolina.
Pizza fritta|Impasto chiuso e fritto, spesso con ricotta, cicoli e provola.|Deep-fried folded dough, often with ricotta and provola.
Orecchiette con cime di rapa|Pasta pugliese a piccole orecchie con cime di rapa, aglio e olio.|Small ear-shaped pasta with turnip greens, garlic and oil.
Panzerotto|Mezzaluna di pasta fritta ripiena di pomodoro e mozzarella.|Fried half-moon pastry filled with tomato and mozzarella.
Pasticciotto|Frolla ovale salentina ripiena di crema pasticcera.|Oval Salento shortcrust pastry filled with custard.
Cartellate|Nastri di pasta fritta a rosa, con vincotto o miele.|Fried rose-shaped pastry ribbons with grape syrup or honey.
Focaccia barese|Focaccia morbida con patate nell’impasto, pomodorini e olive.|Soft Bari focaccia with potato in the dough, tomatoes and olives.
Pasta con peperoni cruschi|Pasta con peperoni secchi lucani fritti, croccanti e dolci.|Pasta with crisp fried dried sweet peppers from Basilicata.
Pane di Matera|Pane di semola di grano duro dalla crosta spessa e mollica profumata.|Durum semolina bread with thick crust and fragrant crumb.
Strazzate|Biscotti rustici lucani con mandorle e spezie.|Rustic Basilicata almond and spice biscuits.
Calzoncelli|Piccoli fagottini fritti dolci con ripieno di castagne o ceci.|Small sweet fried parcels filled with chestnuts or chickpeas.
Peperoni cruschi|Peperoni secchi fritti rapidamente per ottenere una consistenza croccante.|Dried peppers briefly fried until crisp.
Fileja|Pasta calabrese arrotolata a mano, spesso con ragù piccante.|Hand-rolled Calabrian pasta, often with spicy ragù.
'Nduja|Salume di maiale morbido e molto piccante, spalmabile.|Soft, very spicy spreadable pork sausage.
Pitta 'mpigliata|Sfoglie arrotolate con frutta secca, miele e spezie.|Rolled pastry with dried fruits, honey and spices.
Pignolata|Bocconcini di pasta fritta, ricoperti di miele o glassa.|Small fried dough bites coated in honey or icing.
Morzello catanzarese|Frattaglie bovine cotte a lungo nel pomodoro piccante, con pitta.|Beef offal slowly cooked in spicy tomato sauce, served in pitta.
Arancina / arancino|Palla o cono di riso ripieno, impanato e fritto.|Breaded, fried rice ball or cone with savoury filling.
Pasta alla Norma|Pasta con melanzane fritte, pomodoro, basilico e ricotta salata.|Pasta with fried eggplant, tomato, basil and salted ricotta.
Cannolo|Cialda fritta croccante farcita con ricotta dolce, talvolta pistacchio o canditi.|Crisp fried pastry tube filled with sweet ricotta.
Cassata siciliana|Torta di ricotta, pan di Spagna, marzapane e frutta candita.|Ricotta sponge cake with marzipan and candied fruit.
Granita con brioche|Granita siciliana di frutta, caffè o mandorla con brioche soffice.|Sicilian crushed ice dessert with soft brioche.
Panelle|Frittelle sottili di farina di ceci, spesso servite nel pane.|Thin fried chickpea flour fritters, often in bread.
Culurgionis|Ravioli sardi chiusi a spiga con patate, pecorino e menta.|Sardinian braided dumplings of potato, pecorino and mint.
Seadas|Dischi di pasta fritta ripieni di formaggio, con miele.|Fried pastry with cheese filling and honey.
Amaretti sardi|Biscotti alle mandorle con crosticina croccante e cuore morbido.|Almond cookies with crisp exterior and soft centre.
Pardulas|Dolcetti sardi di ricotta o formaggio fresco in cestino di pasta, con zafferano.|Sardinian pastry cups with saffron-scented ricotta or fresh cheese.
Malloreddus|Gnocchetti rigati di semola, spesso con salsiccia e pomodoro.|Ridged semolina gnocchetti, often with sausage and tomatoes.
Bagna càuda|Salsa calda di acciughe, aglio e olio in cui intingere verdure.|Warm anchovy, garlic and oil dip for vegetables.
Agnolotti|Pasta ripiena piemontese di carne arrosto o verdure.|Piedmontese pasta filled with roasted meat or vegetables.
Bonèt|Budino piemontese di cacao, amaretti e caramello.|Piedmontese cocoa, amaretti and caramel pudding.
Gianduiotto|Cioccolatino torinese a barchetta con nocciole e cacao.|Turin boat-shaped chocolate made with hazelnuts and cocoa.
Vitello tonnato|Fettine di vitello con salsa cremosa al tonno e capperi.|Sliced veal with creamy tuna and caper sauce.
Fonduta valdostana|Fontina fusa con latte, burro e tuorli, da gustare calda.|Melted Fontina with milk, butter and egg yolks.
Polenta concia|Polenta arricchita con formaggio e burro fuso.|Polenta enriched with melted cheese and butter.
Tegole valdostane|Cialde sottili e croccanti di nocciole, mandorle e zucchero.|Thin crisp hazelnut and almond wafers.
Torcetti|Biscotti a goccia di pasta burrosa ricoperti di zucchero.|Teardrop-shaped buttery sugar cookies.
Carbonada|Manzo stufato lentamente con cipolla, vino e spezie.|Beef slowly braised with onions, wine and spices.
Risotto alla milanese|Risotto cremoso allo zafferano, spesso servito con ossobuco.|Creamy saffron risotto, often served with ossobuco.
Cassœula|Stufato lombardo di verza e diversi tagli di maiale.|Lombard stew of savoy cabbage and pork cuts.
Panettone|Grande lievitato milanese con uvetta e scorze di agrumi canditi.|Milanese yeast cake with raisins and candied citrus.
Torrone di Cremona|Dolce di albume, miele e mandorle o nocciole, tra ostie sottili.|Nougat of egg whites, honey and almonds or hazelnuts.
Sbrisolona|Torta mantovana friabile con farina di mais, mandorle e burro.|Crumbly Mantuan cake of cornmeal, almonds and butter.
Cotoletta alla milanese|Costoletta di vitello con osso, impanata e fritta nel burro.|Breaded bone-in veal chop fried in butter.
Canederli|Grossi gnocchi di pane raffermo, latte e uova, con speck o formaggio.|Large stale-bread dumplings with eggs, milk, speck or cheese.
Kaiserschmarrn|Frittata dolce spessa, strappata in pezzi, con zucchero a velo.|Thick shredded sweet pancake dusted with icing sugar.
Zelten|Pane dolce trentino con frutta secca, noci e spezie.|Trentino fruit and nut bread with spices.
Spätzle|Piccoli gnocchetti d’impasto morbido, spesso con spinaci o formaggio.|Small soft dough dumplings, often with spinach or cheese.
Cicchetti|Piccoli assaggi da bacaro, su pane o polenta, con pesce, carne o verdure.|Small Venetian bar bites on bread or polenta, with fish, meat or vegetables.
Sarde in saor|Sarde fritte marinate con cipolle e aceto, talvolta uvetta e pinoli.|Fried sardines marinated in onion and vinegar, sometimes raisins and pine nuts.
Frittelle veneziane|Palline fritte di Carnevale con uvetta, crema o zabaione.|Carnival fritters with raisins, custard or zabaglione.
Zaeti|Biscotti veneziani di farina di mais e uvetta.|Venetian cornmeal and raisin biscuits.
Pandoro|Lievitato veronese a stella, soffice e ricoperto di zucchero a velo.|Soft star-shaped Veronese yeast cake dusted with sugar.
Baccalà mantecato|Stoccafisso ammollato lavorato con olio in una crema morbida.|Soaked stockfish whipped with oil into a creamy spread.
Jota|Minestra di fagioli, crauti e patate, spesso con carne affumicata.|Bean, sauerkraut and potato soup, sometimes with smoked pork.
Frico|Patate e formaggio Montasio cotti in padella, con crosta dorata; tipico del Friuli.|Potato and Montasio cheese fried until golden, traditional in Friuli.
Gubana|Lievitato a chiocciola delle Valli del Natisone con noci, uvetta e spezie.|Coiled yeast cake from the Natisone valleys with nuts, raisins and spices.
Cjarsons|Ravioli carnici con ripieni dolci-salati, spesso erbe, ricotta e cannella.|Carnic ravioli with sweet-savoury fillings, often herbs, ricotta and cinnamon.
Focaccia genovese|Focaccia bassa all’olio con superficie salata e fossette.|Thin olive-oil flatbread with salty dimpled surface.
Trofie al pesto|Pasta corta attorcigliata con basilico, pinoli, aglio, formaggio e olio.|Twisted pasta with basil, pine nuts, garlic, cheese and olive oil.
Canestrelli|Biscotti friabili spesso a fiore, spolverati di zucchero.|Crumbly flower-shaped biscuits dusted with sugar.
Pandolce genovese|Dolce natalizio ligure con uvetta, pinoli e canditi.|Ligurian Christmas cake with raisins, pine nuts and candied fruit.
Farinata di ceci|Sottile torta salata di farina di ceci, acqua e olio, cotta al forno.|Thin baked savoury chickpea flour pancake.
Tagliatelle al ragù|Sfoglia all’uovo tagliata a nastri con ragù di carne a lunga cottura.|Egg pasta ribbons with slow-cooked meat ragù.
Tortellini in brodo|Pasta ripiena di carne e formaggio, servita in brodo di carne.|Meat and cheese-filled pasta served in meat broth.
Zuppa inglese|Dessert a strati di savoiardi o pan di Spagna, crema pasticcera e alchermes.|Layered sponge dessert with custard and alchermes.
Certosino|Dolce natalizio bolognese di miele, mandorle, spezie e canditi.|Bolognese Christmas cake with honey, almonds, spices and candied fruit.
Lasagne alla bolognese|Sfoglie verdi agli spinaci alternate a ragù, besciamella e parmigiano.|Green spinach pasta layers with ragù, béchamel and Parmesan.
Lampredotto|Quarto stomaco bovino bollito e servito nel panino con salsa verde.|Boiled beef abomasum served in a roll with green sauce.
Ribollita|Zuppa toscana di pane raffermo, cavolo nero, fagioli e verdure.|Tuscan soup of stale bread, black kale, beans and vegetables.
Cantucci|Biscotti alle mandorle cotti due volte, spesso con vin santo.|Twice-baked almond biscuits, often served with vin santo.
Ricciarelli|Dolci senesi morbidi di mandorle e zucchero a velo.|Soft Sienese almond sweets dusted with icing sugar.
Panforte|Dolce senese compatto con miele, noci, canditi e spezie.|Dense Sienese confection with honey, nuts, candied fruit and spices.
Pappa al pomodoro|Minestra densa di pane raffermo, pomodoro, aglio, basilico e olio.|Thick soup of stale bread, tomatoes, garlic, basil and oil.
Piadina|Pane piatto romagnolo da farcire con squacquerone, salumi o verdure.|Romagna flatbread filled with soft cheese, cured meats or vegetables.
`.trim().split('\n');
for(const row of REG_DISH_TEXT){const [n,it,en]=row.split('|');if(!DISH_NOTES[n])DISH_NOTES[n]=[it,en,'','','']}
menu('Torino','Trattoria da Ale','Piazza Corpus Domini 17','https://trattoriadaale.it/?page_id=191',[['Agnolotti piemontesi',13],['Peperoni con bagna càuda',12],['Gnocchi al Raschera',12],['Arrosto al Barbera',14]]);
menu('Bari','Osteria del Borgo','Bari Vecchia','https://osteriadelborgobari.it/menu-it/',[['Orecchiette con cime di rapa',13],['Patate, riso e cozze',10],['Purè di fave e cicorie',10],['Pizza Margherita',7],['Tiramisù',5]]);
menu('Palermo','I Pastari','Palermo centro storico','https://www.ipastari.it/',[['Rigatone alla Norma',9]]);
menu('Genova','Da Ago e Ale','Genova','https://www.daagoeale.it/',[['Menu pranzo da',10]]);
menu('Genova','Sava','Genova','https://www.savagenova.it/wp-content/uploads/2025/10/Menu-pranzo-Sava-2526.pdf.pdf',[['Trofie al pesto',11],['Minestrone alla genovese',10]]);
menu('Trento','Ristorante Al Vo','Trento','https://www.ristorantealvo.it/menu-del-giorno/1000/',[['Secondo del giorno (esempio)',12.5]]);
// Additional local fare, retained as indicative estimates unless an exact menu is linked.
function extraFood(c,...rows){INFO[c]??={};const f=INFO[c].food??=[...(c==='Trieste'?[]:[])];for(const row of rows)if(!f.some(x=>x[0]===row[0]))f.push(row)}
const EXTRA_DISHES={
Trieste:[['Gnocchi alla busara',14,20,'Gnocchi alla busara','savory','https://albarattolo.it/'],['Baccalà mantecato',6,10,'Baccalà mantecato','savory','https://www.buffetdapepi1897.it/il-men%C3%B9'],['Salsiccia di Cragno',6,10,'Kranjska klobasa','savory','https://www.buffetdapepi1897.it/il-men%C3%B9'],['Chifeletti di patate',4,8,'Chifeletti','savory','https://www.turismofvg.it/it/enogastronomia'],['Gnocchi di susine',9,15,'Gnocchi di susine','sweet','https://www.turismofvg.it/it/enogastronomia'],['Palacinche',4,8,'Palatschinken','sweet','https://www.turismofvg.it/it/enogastronomia'],['Krapfen',2,4,'Berliner','sweet','https://www.turismofvg.it/it/enogastronomia'],['Buchteln',4,7,'Buchteln','sweet','https://www.turismofvg.it/it/enogastronomia']],
Roma:[['Amatriciana',8,15,'Amatriciana','savory'],['Gricia',8,15,'Gricia','savory'],['Saltimbocca alla romana',12,20,'Saltimbocca','savory'],['Trippa alla romana',10,16,'Trippa alla romana','savory'],['Porchetta',5,9,'Porchetta','savory'],['Abbacchio alla scottadito',15,24,'Abbacchio','savory'],['Puntarelle',5,8,'Puntarelle','savory'],['Tiramisù',4,8,'Tiramisù','sweet']],
Venezia:[['Bigoli in salsa',10,17,'Bigoli in salsa','savory'],['Fegato alla veneziana',12,19,'Fegato alla veneziana','savory'],['Risi e bisi',9,16,'Risi e bisi','savory'],['Mołéche',15,25,'Moleche','savory'],['Busolai',3,6,'Bussolai','sweet']],
Napoli:[['Pasta alla genovese',10,16,'Genovese','savory'],['Cuoppo',5,10,'Cuoppo','savory'],['Parmigiana di melanzane',8,14,'Parmigiana','savory'],['Mozzarella di bufala',6,12,'Mozzarella di bufala','savory'],['Struffoli',3,7,'Struffoli','sweet'],['Graffa napoletana',2,4,'Graffa','sweet']],
Firenze:[['Bistecca alla fiorentina (al kg)',45,70,'Bistecca alla fiorentina','savory'],['Crostini toscani',5,9,'Crostini toscani','savory'],['Pici al ragù',10,16,'Pici','savory'],['Trippa alla fiorentina',8,14,'Trippa','savory'],['Schiacciata',3,7,'Schiacciata','savory'],['Schiacciata alla fiorentina',3,6,'Schiacciata alla fiorentina','sweet']],
Milano:[['Ossobuco',18,28,'Ossobuco','savory'],['Mondeghili',6,12,'Mondeghili','savory'],['Riso al salto',9,15,'Riso al salto','savory'],['Michetta',2,5,'Michetta','savory'],['Torta meneghina',4,7,'Torta meneghina','sweet']],
Bologna:[['Balanzoni',12,19,'Balanzoni','savory'],['Cotoletta alla bolognese',14,22,'Cotoletta alla bolognese','savory'],['Mortadella con tigelle',6,12,'Mortadella','savory'],['Friggione',5,9,'Friggione','savory'],['Raviole bolognesi',2,5,'Raviole','sweet']],
Genova:[['Cappon magro',16,25,'Cappon magro','savory'],['Minestrone alla genovese',8,13,'Minestrone','savory'],['Ravioli al tocco',11,17,'Ravioli','savory'],['Pansoti in salsa di noci',11,17,'Pansoti','savory'],['Latte dolce fritto',4,8,'Latte dolce fritto','sweet']],
Bari:[['Patate, riso e cozze',8,15,'Tiella barese','savory'],['Purè di fave e cicorie',8,13,'Fave e cicoria','savory'],['Spaghetti all’assassina',10,16,'Spaghetti all’assassina','savory'],['Pettole',3,6,'Pettole','savory'],['Sporcamuss',3,6,'Sporcamuss','sweet']],
Palermo:[['Sfincione',2,5,'Sfincione','savory'],['Pane ca meusa',4,7,'Pane con la milza','savory'],['Caponata',6,11,'Caponata','savory'],['Sarde a beccafico',8,15,'Sarde a beccafico','savory'],['Frutta martorana',3,7,'Frutta martorana','sweet']]
};
const EXTRA_NOTES=`
Gnocchi alla busara|Gnocchi di patate con scampi, pomodoro e prezzemolo.|Potato gnocchi with langoustines, tomato and parsley.
Salsiccia di Cragno|Salsiccia slovena di maiale leggermente affumicata, servita calda.|Slovenian lightly smoked pork sausage served hot.
Chifeletti di patate|Piccole mezzelune di pasta di patate fritte, soffici all’interno.|Small crescent-shaped fried potato dough bites.
Gnocchi di susine|Gnocchi di patate ripieni di prugne, con burro, pangrattato e cannella; anche come primo.|Potato dumplings filled with plums, butter, breadcrumbs and cinnamon.
Palacinche|Crespelle sottili mitteleuropee farcite con marmellata o crema.|Thin Central European crêpes filled with jam or cream.
Krapfen|Bombolone lievitato fritto, ripieno di confettura o crema.|Fried yeast doughnut filled with jam or custard.
Buchteln|Panini dolci lievitati cotti insieme, spesso farciti con confettura.|Soft baked yeast buns, often filled with jam.
Amatriciana|Pasta con guanciale, pomodoro e pecorino romano.|Pasta with cured pork cheek, tomato and Pecorino Romano.
Gricia|Pasta con guanciale, pecorino e pepe, senza pomodoro.|Pasta with pork cheek, pecorino and pepper, without tomato.
Saltimbocca alla romana|Fettine di vitello con prosciutto crudo e salvia.|Veal slices with prosciutto and sage.
Trippa alla romana|Trippa stufata nel pomodoro con menta e pecorino.|Tripe stewed with tomato, mint and pecorino.
Porchetta|Maiale arrosto disossato alle erbe, servito anche in panino.|Boneless roasted pork seasoned with herbs, often in a roll.
Abbacchio alla scottadito|Costolettine di agnello grigliate e servite calde.|Hot grilled lamb chops.
Puntarelle|Germogli di cicoria croccanti con acciughe, aglio e aceto.|Crisp chicory shoots with anchovies, garlic and vinegar.
Tiramisù|Savoiardi al caffè, crema al mascarpone e cacao.|Coffee-soaked ladyfingers layered with mascarpone and cocoa.
Bigoli in salsa|Pasta lunga spessa con cipolla e acciughe o sarde.|Thick long pasta with onion and anchovies or sardines.
Fegato alla veneziana|Fegato di vitello cotto con cipolle e spesso polenta.|Calf liver cooked with onions, often with polenta.
Risi e bisi|Riso e piselli, cremoso fra risotto e minestra.|Rice and peas, creamy between risotto and soup.
Mołéche|Piccoli granchi di laguna al momento della muta, fritti interi; stagionali.|Seasonal soft-shell lagoon crabs, fried whole.
Busolai|Biscotti burrosi ad anello tradizionali di Burano.|Traditional buttery ring biscuits from Burano.
Pasta alla genovese|Ragù napoletano di cipolle e carne cotto molto lentamente.|Neapolitan slow-cooked meat and onion sauce.
Cuoppo|Cono di carta con fritti misti di pesce o di terra.|Paper cone of mixed fried seafood or other bites.
Parmigiana di melanzane|Strati di melanzane, pomodoro, formaggio e basilico cotti al forno.|Baked layers of eggplant, tomato, cheese and basil.
Mozzarella di bufala|Formaggio fresco a pasta filata da latte di bufala.|Fresh stretched-curd buffalo milk cheese.
Struffoli|Palline fritte ricoperte di miele e confettini.|Fried dough balls covered in honey and sprinkles.
Graffa napoletana|Ciambella lievitata fritta, spesso con patate nell'impasto e zucchero.|Fried yeast dough ring, often with potato and sugar.
Bistecca alla fiorentina (al kg)|Taglio alto di manzo con osso, cotto alla brace; prezzo generalmente a peso.|Thick bone-in grilled beef steak, usually priced by weight.
Crostini toscani|Pane tostato con paté di fegatini di pollo.|Toast with chicken liver pâté.
Pici al ragù|Spaghettoni toscani fatti a mano con ragù.|Hand-rolled thick Tuscan spaghetti with meat sauce.
Trippa alla fiorentina|Trippa cotta con pomodoro e parmigiano.|Tripe cooked with tomato and Parmesan.
Schiacciata|Pane piatto all'olio, semplice o farcito.|Flat olive-oil bread, plain or filled.
Schiacciata alla fiorentina|Torta soffice agrumata di Carnevale con zucchero a velo.|Citrus-scented Carnival sponge cake with icing sugar.
Ossobuco|Stinco di vitello brasato, spesso con gremolata e risotto.|Braised veal shank, often with gremolata and risotto.
Mondeghili|Polpette milanesi di carne cotta recuperata, impanate e fritte.|Milanese fried meatballs made from leftover cooked meat.
Riso al salto|Risotto avanzato compattato e dorato in padella.|Leftover risotto pressed and fried until crisp.
Michetta|Panino milanese dalla crosta croccante e interno leggero.|Milanese bread roll with crisp crust and airy interior.
Torta meneghina|Torta milanese di mele, soffice e rustica.|Rustic soft Milanese apple cake.
Balanzoni|Pasta verde ripiena di ricotta e mortadella, spesso al burro.|Green pasta stuffed with ricotta and mortadella.
Cotoletta alla bolognese|Fetta di vitello impanata, con prosciutto e parmigiano.|Breaded veal cutlet topped with prosciutto and Parmesan.
Mortadella con tigelle|Salume bolognese servito con piccole focacce tonde.|Bolognese cured sausage with small round flatbreads.
Friggione|Cipolle stufate a lungo con pomodoro.|Onions slowly stewed with tomato.
Raviole bolognesi|Mezzelune di frolla ripiene di mostarda dolce.|Shortcrust half-moons filled with sweet fruit preserve.
Cappon magro|Composizione ligure di pesce, verdure e salsa verde.|Ligurian layered fish and vegetable salad with green sauce.
Minestrone alla genovese|Zuppa di verdure e legumi profumata al pesto.|Vegetable and legume soup seasoned with pesto.
Ravioli al tocco|Pasta ripiena con sugo ligure di carne a lunga cottura.|Filled pasta with a Ligurian slow-cooked meat sauce.
Pansoti in salsa di noci|Pasta ripiena alle erbe con salsa cremosa di noci.|Herb-filled pasta with creamy walnut sauce.
Latte dolce fritto|Crema di latte rassodata, tagliata e fritta in bocconcini.|Set milk custard cut into bites and fried.
Patate, riso e cozze|Tiella barese al forno con strati di patate, riso e cozze.|Bari baked casserole of potatoes, rice and mussels.
Purè di fave e cicorie|Purea di fave secche con cicoria e olio extravergine.|Dried broad bean purée with chicory and olive oil.
Spaghetti all’assassina|Spaghetti cotti direttamente in padella con pomodoro piccante, fino a croccantezza.|Spaghetti pan-cooked in spicy tomato sauce until crisp.
Pettole|Palline di pasta lievitata fritte; salate o dolci secondo variante.|Fried yeast dough balls, savoury or sweet.
Sporcamuss|Sfoglie croccanti farcite di crema e zucchero a velo.|Crisp pastry filled with custard and dusted with sugar.
Sfincione|Focaccia palermitana alta con pomodoro, cipolla, acciughe e formaggio.|Thick Palermo focaccia with tomato, onions, anchovies and cheese.
Pane ca meusa|Panino palermitano con milza e polmone di vitello cotti nello strutto.|Palermo roll with veal spleen and lung cooked in lard.
Caponata|Melanzane con sedano, olive, capperi e salsa agrodolce.|Eggplant with celery, olives, capers and sweet-sour sauce.
Sarde a beccafico|Sarde ripiene di pangrattato, uvetta e pinoli.|Sardines stuffed with breadcrumbs, raisins and pine nuts.
Frutta martorana|Dolci di pasta di mandorle modellati e dipinti come frutta.|Almond paste sweets modelled and coloured like fruit.
`.trim().split('\n');
for(const row of EXTRA_NOTES){const [n,it,en]=row.split('|');DISH_NOTES[n]=[it,en,'','','']}
ticket('Trieste','Castello di Miramare','€12 (2026) · €15 (01–25/03/2027*)','https://miramare.cultura.gov.it/visita/','discount');
TICKETS.Trieste['Castello di Miramare'].price='€12 (2026) · €15 (01/01–25/03/2027)';
ticket('Roma','Colosseo','€18 / €2','https://colosseo.it/en/tickets/colosseum-roman-forum-palatine/','discount');
ticket('Venezia','Palazzo Ducale','€35 / €15 · €30 online ≥30 gg','https://palazzoducale.visitmuve.it/en/visitor-information/','discount');
ticket('Firenze','Galleria degli Uffizi','€25 (giorno visita, 2026)','https://www.uffizi.it/gli-uffizi','discount');
ticket('Firenze','Uffizi','€25 (giorno visita, 2026)','https://www.uffizi.it/gli-uffizi','discount');
ticket('Milano','Duomo di Milano','€15 / €7,50 (Culture Pass)','https://www.duomomilano.it/aggiornamenti-modalita-di-accesso-complesso-monumentale-2025/','discount');
ticket('Milano','Duomo','€15 / €7,50 (Culture Pass)','https://www.duomomilano.it/aggiornamenti-modalita-di-accesso-complesso-monumentale-2025/','discount');
function triestePlace(n,kind,path,it,en,de,es,fr){let u=path.startsWith('http')?path:'https://www.discover-trieste.it/vivi/arte-e-cultura/musei/'+path;monument('Trieste',n,null,null,kind,u,'check',[it,en,de,es,fr])}
triestePlace('Museo del Mare','museum','museo-del-mare','Al Magazzino 26 del Porto Vecchio, modelli navali, arredi di bordo e documenti raccontano la storia marittima di Trieste, dalle innovazioni di Ressel e Marconi alla grande marineria del Novecento.','At Warehouse 26 in the Old Port, ship models, furnishings and documents tell Trieste’s maritime history.','Im Lagerhaus 26 des Alten Hafens erzählen Schiffsmodelle und Dokumente die Seefahrtsgeschichte.','En el Almacén 26 del Puerto Viejo, maquetas, mobiliario y documentos cuentan la historia marítima.','Dans le Magazzino 26 du vieux port, maquettes, mobilier et documents retracent l’histoire maritime.');
triestePlace('Kleine Berlin','museum','kleine-berlin','Rete di gallerie del secondo conflitto mondiale, in parte rifugio civile e in parte struttura militare tedesca. Le visite guidate ricostruiscono una storia urbana spesso invisibile in superficie.','World War II tunnels, partly a civilian air-raid shelter and partly a German military facility; guided visits explain the city’s history.','Tunnel aus dem Zweiten Weltkrieg, teils ziviler Luftschutzraum, teils militärische Anlage.','Galerías de la Segunda Guerra Mundial, refugio civil e instalación militar; visitas guiadas.','Galeries de la Seconde Guerre mondiale, abri civil et installation militaire ; visites guidées.');
triestePlace('Museo Joyce','museum','museo-joyce','La mostra segue gli anni triestini di James Joyce attraverso lettere, documenti, fotografie e i luoghi che ispirarono la sua scrittura. Il Bloomsday del 16 giugno celebra Ulisse.','Documents, letters and photographs trace James Joyce’s years in Trieste; Bloomsday celebrates Ulysses on 16 June.','Briefe, Dokumente und Fotografien zeigen James Joyces Jahre in Triest; Bloomsday am 16. Juni.','Cartas, documentos y fotografías recorren los años de Joyce en Trieste; Bloomsday el 16 de junio.','Lettres, documents et photographies retracent les années de Joyce à Trieste ; Bloomsday le 16 juin.');
triestePlace('Museo Sveviano','museum','museo-sveviano','Manoscritti, fotografie, corrispondenza e libri ricordano Italo Svevo, autore della Coscienza di Zeno, e la sua amicizia con Joyce. È un luogo essenziale per capire la Trieste letteraria.','Manuscripts, photographs and correspondence recall Italo Svevo and his friendship with Joyce.','Manuskripte, Fotografien und Briefe erinnern an Italo Svevo und seine Freundschaft mit Joyce.','Manuscritos, fotografías y cartas evocan a Italo Svevo y su amistad con Joyce.','Manuscrits, photographies et lettres évoquent Italo Svevo et son amitié avec Joyce.');
triestePlace('Museo Postale e Telegrafico della Mitteleuropa','museum','museo-postale-telegrafico-mitteleuropa','Nel Palazzo delle Poste del 1894 trovi apparecchi telegrafici, francobolli, documenti e la ricostruzione di un ufficio storico. Racconta i collegamenti postali dell’Europa centrale.','The 1894 post office palace displays telegraph equipment, stamps, documents and a recreated historic post office.','Im Postpalast von 1894 sind Telegrafen, Briefmarken und ein historisches Postamt zu sehen.','El palacio de Correos de 1894 conserva telégrafos, sellos y una oficina histórica.','Le palais des postes de 1894 présente télégraphes, timbres et un bureau historique.');
triestePlace("Museo d'Arte Orientale",'museum','museo-d-arte-orientale','Collezioni di porcellane cinesi e giapponesi, tessuti, stampe ukiyo-e e oggetti legati ai commerci di Trieste con l’Asia. La visita mostra l’importanza del porto negli scambi culturali.','Chinese and Japanese porcelain, textiles and ukiyo-e prints document Trieste’s connections with Asia.','Chinesisches und japanisches Porzellan, Textilien und Ukiyo-e-Drucke zeigen Triests Beziehungen zu Asien.','Porcelana china y japonesa, textiles y estampas ukiyo-e reflejan los vínculos con Asia.','Porcelaines chinoises et japonaises, textiles et estampes ukiyo-e témoignent des liens avec l’Asie.');
triestePlace('Museo Teatrale Carlo Schmidl','museum','museo-teatrale-carlo-schmidl','Nel Palazzo Gopcevich, lungo il Canal Grande, costumi, locandine, strumenti musicali e archivi illustrano la storia del teatro e della musica a Trieste; particolare rilievo all’archivio di Giorgio Strehler.','Palazzo Gopcevich houses theatre costumes, posters, instruments and the Giorgio Strehler archive.','Im Palazzo Gopcevich finden sich Theaterkostüme, Plakate, Instrumente und das Giorgio-Strehler-Archiv.','El Palazzo Gopcevich alberga vestuario teatral, carteles, instrumentos y el archivo de Giorgio Strehler.','Le Palazzo Gopcevich abrite costumes, affiches, instruments et archives de Giorgio Strehler.');
triestePlace('Museo del Risorgimento e Sacrario Oberdan','museum','museo-del-risorgimento-e-sacrario-oberdan','Documenti, cimeli, dipinti e testimonianze personali aiutano a comprendere il Risorgimento e le vicende del confine orientale italiano. Il sacrario ricorda Guglielmo Oberdan.','Documents, paintings and personal objects trace the Risorgimento and the history of Italy’s eastern border.','Dokumente, Gemälde und persönliche Gegenstände erzählen die Geschichte des Risorgimento und der Ostgrenze.','Documentos, pinturas y objetos personales explican el Risorgimento y la frontera oriental italiana.','Documents, peintures et objets personnels retracent le Risorgimento et l’histoire de la frontière orientale.');
triestePlace('Orto Botanico','walk','orto-botanico','Collezioni di flora spontanea, piante medicinali, acquatiche e succulente; una visita tranquilla per conoscere la biodiversità del territorio e la ricerca botanica.','Native flora, medicinal and aquatic plants, and succulents illustrate local biodiversity.','Heimische Flora, Heil- und Wasserpflanzen zeigen die lokale Biodiversität.','Flora autóctona, plantas medicinales y acuáticas muestran la biodiversidad local.','Flore locale, plantes médicinales et aquatiques illustrent la biodiversité.');
triestePlace('Strada Napoleonica','walk','https://www.turismofvg.it/en/outdoor/rilke-path?LangSetCMS=en','Percorso panoramico fra Opicina e Prosecco sul bordo del Carso, lungo circa quattro chilometri, con vista sul faro, sul castello di Miramare e sul golfo. Verificare condizioni del fondo e caldo estivo.','Panoramic Karst walk between Opicina and Prosecco with views of the gulf and Miramare.','Panoramaweg am Karst zwischen Opicina und Prosecco mit Blick auf den Golf.','Paseo panorámico del Karst entre Opicina y Prosecco con vistas al golfo.','Promenade panoramique du Karst entre Opicina et Prosecco, avec vue sur le golfe.');
triestePlace('Sentiero Rilke','walk','https://www.turismofvg.it/it/outdoor/sentiero-rilke','Circa 1,7 km tra Sistiana e Duino, lungo falesie calcaree a picco sul mare. Panorama eccezionale; rimanere sul sentiero e prestare attenzione ai bordi e al fondo.','About 1.7 km between Sistiana and Duino along sea cliffs. Stay on the marked path.','Rund 1,7 km zwischen Sistiana und Duino an Meeresklippen; auf markierten Wegen bleiben.','Unos 1,7 km entre Sistiana y Duino sobre acantilados; sigue el sendero señalizado.','Environ 1,7 km entre Sistiana et Duino le long des falaises ; rester sur le sentier.');
triestePlace('Val Rosandra','walk','https://www.turismofvg.it/it/carso/itinerari/riserva-naturale-della-val-rosandra','Riserva carsica caratterizzata da torrente, pareti rocciose, cascata e resti di un acquedotto romano. Percorsi di difficoltà diverse; scegliere solo quelli adatti alle proprie capacità.','Karst reserve with stream, cliffs, waterfall and Roman aqueduct remains; choose suitable trails.','Karstschutzgebiet mit Bach, Felsen, Wasserfall und römischen Aquäduktresten.','Reserva kárstica con arroyo, rocas, cascada y restos de un acueducto romano.','Réserve karstique avec torrent, falaises, cascade et vestiges d’aqueduc romain.');
const EU_DISH_TEXT=`
Crêpe|Crespella sottile di farina, latte e uova, dolce o salata.|Thin pancake of flour, milk and eggs, sweet or savoury.
Quiche lorraine|Torta salata della Lorena con pancetta, uova e panna.|Lorraine savoury tart with bacon, eggs and cream.
Bratwurst|Salsiccia tedesca arrostita o grigliata, servita spesso con pane e senape.|German grilled sausage, often with bread and mustard.
Brezel|Pane a forma di nodo dalla crosta scura e salata.|Knotted bread with dark salty crust.
Tortilla de patatas|Frittata spagnola spessa di patate e uova, a volte con cipolla.|Thick Spanish potato and egg omelette, sometimes with onion.
Tapas|Piccole porzioni spagnole da condividere, fredde o calde.|Small Spanish hot or cold dishes for sharing.
Pastel de nata|Cestino di sfoglia portoghese ripieno di crema all’uovo caramellata.|Portuguese flaky custard tart with caramelized top.
Bacalhau|Baccalà portoghese preparato al forno, in frittelle o con patate.|Portuguese salt cod prepared baked, as fritters or with potatoes.
Kranjska klobasa|Salsiccia slovena della Carniola di maiale, servita con pane e senape.|Slovenian Carniolan pork sausage with bread and mustard.
Potica|Dolce sloveno lievitato arrotolato, con ripieni di noci o altri ingredienti.|Slovenian rolled yeast cake, often with walnut filling.
Ćevapi|Piccoli cilindri di carne macinata grigliata, con pane e cipolla.|Small grilled minced-meat rolls, with bread and onion.
Peka|Carne o pesce e verdure cotti sotto campana con brace.|Meat or fish and vegetables cooked under a bell-shaped lid with embers.
Wiener Schnitzel|Sottile fetta di vitello impanata e fritta, accompagnata da limone.|Thin breaded fried veal cutlet served with lemon.
Apfelstrudel|Pasta arrotolata con mele, uvetta e cannella.|Rolled pastry with apples, raisins and cinnamon.
Svíčková|Manzo con crema di ortaggi, panna e gnocchi di pane.|Beef with creamy root-vegetable sauce and bread dumplings.
Guláš|Stufato ceco di manzo, cipolle e paprika con knedlíky.|Czech beef, onion and paprika stew with bread dumplings.
Gulyás|Zuppa ungherese di manzo, patate e paprika.|Hungarian beef, potato and paprika soup.
Moussaka|Sformato greco di melanzane, carne e besciamella.|Greek layered bake of eggplant, meat and béchamel.
Souvlaki|Spiedini greci di carne grigliata, spesso in pita con verdure.|Greek grilled meat skewers, often in pita with vegetables.
Fish and chips|Pesce in pastella fritto con patatine spesse.|Battered fried fish with thick chips.
Irish stew|Stufato irlandese di agnello o montone, patate e cipolle.|Irish lamb or mutton stew with potatoes and onions.
Stroopwafel|Due cialde sottili con ripieno di sciroppo caramellato.|Two thin waffles joined with caramel syrup.
Gaufre|Cialda belga dolce, croccante o morbida secondo la ricetta.|Belgian waffle, crisp or soft depending on the recipe.
Pierogi|Ravioli polacchi con ripieno di patate, formaggio, carne o frutta.|Polish dumplings filled with potato, cheese, meat or fruit.
Sarmale|Involtini di cavolo o vite con carne e riso.|Cabbage or vine-leaf rolls stuffed with meat and rice.
Pastizzi|Pasticcini salati maltesi di sfoglia con ricotta o piselli.|Maltese flaky savoury pastries filled with ricotta or peas.
Rösti|Patate grattugiate, compattate e dorate in padella.|Grated potatoes pressed and pan-fried until golden.
Köttbullar|Polpette svedesi servite spesso con purè e confettura di mirtilli rossi.|Swedish meatballs often served with mashed potatoes and lingonberry jam.
Fårikål|Stufato norvegese di montone e cavolo con pepe in grani.|Norwegian mutton and cabbage stew with peppercorns.
Smørrebrød|Fette di pane di segale guarnite con pesce, carne o verdure.|Danish open rye-bread sandwiches with fish, meat or vegetables.
Karjalanpiirakka|Tortina finlandese di segale ripiena di riso, servita con burro e uovo.|Finnish rye-crust rice pie, served with egg butter.
Mantı|Piccoli ravioli turchi di carne con yogurt e paprika.|Small Turkish meat dumplings with yogurt and paprika.
Escudella|Zuppa catalana ricca di carni, legumi, verdure e pasta.|Catalan soup with meat, legumes, vegetables and pasta.
Byrek|Sfoglia balcanica ripiena di formaggio, spinaci o carne.|Balkan flaky pastry filled with cheese, spinach or meat.
Banitsa|Sfoglia bulgara arrotolata con formaggio e uova.|Bulgarian rolled flaky pastry with cheese and eggs.
Halloumi|Formaggio cipriota compatto che si presta alla griglia.|Firm Cypriot cheese suitable for grilling.
Kama|Miscela estone di farine tostate di cereali e legumi, consumata con kefir o yogurt.|Estonian toasted grain and legume flour mix with kefir or yogurt.
Skyr|Latticino islandese denso e ricco di proteine, tradizionalmente servito freddo.|Thick Icelandic dairy product traditionally served cold.
Cepelinai|Grandi gnocchi lituani di patate ripieni di carne o formaggio.|Large Lithuanian potato dumplings filled with meat or cheese.
Pelēkie zirņi|Piselli grigi lettoni serviti spesso con pancetta e cipolle.|Latvian grey peas, often with bacon and onions.
Judd mat Gaardebounen|Maiale affumicato lussemburghese con fave.|Luxembourg smoked pork served with broad beans.
Mămăligă|Polenta romena di farina di mais, spesso con formaggio e panna acida.|Romanian cornmeal polenta, often with cheese and sour cream.
Kačamak|Polenta balcanica con farina di mais, talvolta patate e formaggio.|Balkan cornmeal porridge, sometimes with potato and cheese.
Tavče gravče|Fagioli cotti al forno in terracotta, con cipolla e paprika.|Baked beans in earthenware with onion and paprika.
Pljeskavica|Hamburger balcanico di carne macinata grigliata con pane e condimenti.|Grilled Balkan minced-meat patty with bread and toppings.
Bryndzové halušky|Gnocchetti slovacchi di patate con formaggio ovino bryndza e pancetta.|Slovak potato dumplings with sheep cheese and bacon.
Borsch|Zuppa dell’Europa orientale a base di barbabietola, con varianti di carne e verdure.|Eastern European beetroot soup with vegetable and meat variations.
Pelmeni|Ravioli di pasta sottile ripieni di carne, bolliti.|Boiled thin-dough dumplings filled with meat.
Draniki|Frittelle bielorusse di patate grattugiate.|Belarusian grated-potato pancakes.
Khachapuri|Pane georgiano farcito con formaggio; alcune varianti con uovo.|Georgian cheese-filled bread, sometimes with egg.
Khorovats|Carne armena grigliata su brace con verdure.|Armenian charcoal-grilled meat with vegetables.
Plov|Riso pilaf cotto con carne, carote e spezie, con numerose varianti.|Rice pilaf cooked with meat, carrots and spices, with many variations.
Flija|Strati sottili di pastella cotti uno dopo l’altro, tradizionali in Kosovo e Albania.|Layers of thin batter cooked one by one, traditional in Kosovo and Albania.
`.trim().split('\n');
for(const row of EU_DISH_TEXT){const [n,it,en]=row.split('|');DISH_NOTES[n]=[it,en,'','','']}
menu('Trieste','Antica Trattoria Suban','Via Emilio Comici 2','https://www.suban.it/menu-2/',[['Jota triestina',10],['Prosciutto cotto con kren',11],['Fusi all’istriana',12],['Gulasch',15],['Patate in tecia',5],['Rigojancsi',9],['Strudel di mele',8]],'+39 040 54368','restaurant','Trattoria storica con ricette triestine; coperto pubblicato €3.');
INFO.Trieste.restaurants.push(
['Trattoria Da Giovanni','Via San Lazzaro 14/B','Jota, caldaia, gnocchi, fritto, strudel e Sacher',null,'https://trattoriadagiovanni.com/menu/','+39 040 639396',null,null],
['Trattoria Al Moro','Via del Destriero 1','Trattoria / carne',null,'','+39 040 2336608',null,null],
['Trattoria Mara','Via Vittoria Colonna 5','Cucina locale',null,'','+39 345 8598242',null,null],
['Hostaria G. Strehler','Via Giorgio Strehler 5','Trattoria',null,'','+39 040 7600177',null,null],
['Antica Hostaria da Libero','Via Risorta 7/A','Cucina italiana',null,'','+39 040 301113',null,null],
['Osteria Da Roby','Via Vincenzo Scussa 8','Osteria',null,'','+39 327 4731347',null,null],
['NOVO Foraperfora','Via Luigi Cadorna 10/A','Ristorante / birreria',null,'','+39 349 0946729',null,null],
['Osteria da Marino','Via del Ponte 5','Osteria',null,'','+39 040 366596',null,null],
['Trattoria Da Ucio','Via San Marco 15','Cucina locale',null,'','+39 040 768835',null,null],
['Osteria Sociale Casa del Popolo','Via Ponziana 14','Cucina italiana',null,'','+39 040 774382',null,null],
['Birreria Forst','Via Giorgio Galatti 11','Canederli, spätzle e cucina triestina',null,'https://www.forst.it/it/locali/forsterbrau-europa-trieste/','',null,null]);
const approdo=INFO.Trieste.restaurants.find(r=>r[0]==="Buffet L'Approdo");if(approdo)approdo[4]='https://www.buffetapprodo.it/menu/';
INFO.Trieste.hotels.push(
['B&B Ametista','Piazza della Libertà 6','',null,null,'B&B · stazione / station','+39 345 3152686'],
['Albergo alla Posta','Piazza Guglielmo Oberdan 1','',null,null,'Centro / centre','+39 040 365208'],
['Pensione Rittmeyer','Via Cecilia de Rittmeyer 2','',null,null,'Pensione / guest house','+39 040 3498608'],
["B&B Deco'",'Scala al Belvedere 2','',null,null,'B&B','+39 040 411593'],
['Affittacamere Iris','Via Trento 16','',null,null,'Affittacamere / guest house','+39 345 2173791'],
['Smart Rooms','Via Niccolò Machiavelli 28','',null,null,'Affittacamere / guest house','+39 342 0461220'],
['Hotel Milano','Via Carlo Ghega 17','',null,null,'Stazione / station','+39 040 369680'],
['B&B Crocevia','Via Fabio Severo 3','',null,null,'B&B','+39 333 8534360'],
['Marta','Via Valdirivo 11','',null,null,'Affittacamere / guest house','+39 040 660242'],
['Golden Rooms Bed & Breakfast','Viale Miramare 27','',null,null,'B&B','+39 348 4559394'],
['Addicted to Paradise','Via Benvenuto Cellini 2','',null,null,'B&B','+39 339 6426799'],
['B&B Trieste Plus','Via Udine 12','',null,null,'B&B','+39 340 2360894'],
['B&B Palazzo Panfilli','Via della Geppa 2','',null,null,'B&B','+39 335 434587'],
['Al Giardino Leonor','Via Giovanni Boccaccio 19','',null,null,'B&B','+39 338 8052208']);
