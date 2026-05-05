export const countries = [
  'United States', 'China', 'Germany', 'Japan', 'India', 'United Kingdom', 'France', 'Brazil', 'Italy', 'Canada',
  'Russia', 'Mexico', 'South Korea', 'Australia', 'Spain', 'Indonesia', 'Turkey', 'Netherlands', 'Saudi Arabia', 'Switzerland',
  'Poland', 'Argentina', 'Sweden', 'Belgium', 'Thailand', 'Israel', 'Ireland', 'Norway', 'United Arab Emirates', 'Nigeria',
  'Austria', 'Singapore', 'Egypt', 'Vietnam', 'Philippines', 'Iran', 'South Africa', 'Pakistan', 'Chile', 'Colombia',
  'Malaysia', 'Finland', 'Portugal', 'Czech Republic', 'Denmark', 'Romania', 'Peru', 'Kazakhstan', 'Bangladesh', 'Ukraine'
];

export const cities: Record<string, string[]> = {
  'United States': [
    'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
    'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 'Seattle', 'Denver', 'Washington D.C.',
    'Boston', 'El Paso', 'Nashville', 'Detroit', 'Oklahoma City', 'Portland', 'Las Vegas', 'Memphis', 'Louisville', 'Baltimore',
    'Milwaukee', 'Albuquerque', 'Tucson', 'Fresno', 'Sacramento', 'Mesa', 'Kansas City', 'Atlanta', 'Long Beach', 'Colorado Springs',
    'Raleigh', 'Virginia Beach', 'Omaha', 'Miami', 'Oakland', 'Minneapolis', 'Tulsa', 'Wichita', 'New Orleans', 'Arlington'
  ],
  'China': [
    'Shanghai', 'Beijing', 'Guangzhou', 'Shenzhen', 'Tianjin', 'Wuhan', 'Dongguan', 'Chengdu', 'Foshan', 'Chongqing',
    'Nanjing', 'Shenyang', 'Hangzhou', 'Xi\'an', 'Harbin', 'Suzhou', 'Qingdao', 'Dalian', 'Zhengzhou', 'Shantou',
    'Jinan', 'Ningbo', 'Kunming', 'Wuxi', 'Xiamen', 'Changchun', 'Hefei', 'Changzhou', 'Taiyuan', 'Nanning',
    'Tangshan', 'Changsha', 'Xuzhou', 'Wenzhou', 'Guiyang', 'Urumqi', 'Lanzhou', 'Fuzhou', 'Zhongshan', 'Handan',
    'Weifang', 'Huizhou', 'Zibo', 'Anshan', 'Shaoxing', 'Zhuhai', 'Luohe', 'Xining', 'Haikou', 'Baotou'
  ],
  'Germany': [
    'Berlin', 'Hamburg', 'Munich', 'Cologne', 'Frankfurt', 'Stuttgart', 'Düsseldorf', 'Dortmund', 'Essen', 'Leipzig',
    'Bremen', 'Dresden', 'Hanover', 'Nuremberg', 'Duisburg', 'Bochum', 'Wuppertal', 'Bielefeld', 'Bonn', 'Münster',
    'Karlsruhe', 'Mannheim', 'Augsburg', 'Wiesbaden', 'Gelsenkirchen', 'Mönchengladbach', 'Braunschweig', 'Chemnitz', 'Kiel', 'Aachen',
    'Halle', 'Magdeburg', 'Freiburg', 'Krefeld', 'Lübeck', 'Mainz', 'Erfurt', 'Oberhausen', 'Rostock', 'Kassel',
    'Hagen', 'Hamm', 'Saarbrücken', 'Mülheim', 'Potsdam', 'Ludwigshafen', 'Oldenburg', 'Leverkusen', 'Osnabrück', 'Solingen'
  ],
  'Japan': [
    'Tokyo', 'Yokohama', 'Osaka', 'Nagoya', 'Sapporo', 'Fukuoka', 'Kawasaki', 'Kobe', 'Kyoto', 'Saitama',
    'Hiroshima', 'Sendai', 'Chiba', 'Kitakyushu', 'Setagaya', 'Sakai', 'Niigata', 'Hamamatsu', 'Shizuoka', 'Sagamihara',
    'Nerima', 'Okayama', 'Ota', 'Kanazawa', 'Kumamoto', 'Edogawa', 'Adachi', 'Kagoshima', 'Funabashi', 'Hachioji',
    'Kawaguchi', 'Matsuyama', 'Higashiosaka', 'Utsunomiya', 'Amagasaki', 'Nishinomiya', 'Oita', 'Kurashiki', 'Matsudo', 'Ichikawa',
    'Koshigaya', 'Nagasaki', 'Machida', 'Fujisawa', 'Miyazaki', 'Takamatsu', 'Hirakata', 'Kashiwa', 'Tokorozawa', 'Fukuyama'
  ],
  'India': [
    'Mumbai', 'Delhi', 'Bengaluru', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur',
    'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
    'Ghaziabad', 'Ludhiana', 'Coimbatore', 'Agra', 'Madurai', 'Nashik', 'Vijayawada', 'Faridabad', 'Meerut', 'Rajkot',
    'Kalyan-Dombivli', 'Vasai-Virar', 'Varanasi', 'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Howrah',
    'Ranchi', 'Gwalior', 'Jabalpur', 'Guntur', 'Jodhpur', 'Raipur', 'Kota', 'Guwahati', 'Chandigarh', 'Sholapur'
  ],
  'United Kingdom': [
    'London', 'Birmingham', 'Manchester', 'Glasgow', 'Newcastle upon Tyne', 'Sheffield', 'Liverpool', 'Leeds', 'Bristol', 'Nottingham',
    'Leicester', 'Edinburgh', 'Brighton', 'Bournemouth', 'Middlesbrough', 'Stoke-on-Trent', 'Coventry', 'Sunderland', 'Belfast', 'Birkenhead',
    'Reading', 'Kingston upon Hull', 'Preston', 'Newport', 'Swansea', 'Blackpool', 'Wolverhampton', 'Plymouth', 'Southampton', 'Derby',
    'Milton Keynes', 'Oldham', 'Southend-on-Sea', 'Luton', 'Walsall', 'Colchester', 'Exeter', 'Stockport', 'Oxford', 'Cheltenham',
    'Watford', 'Rotherham', 'Cambridge', 'Gillingham', 'Norwich', 'Solihull', 'Crawley', 'Swindon', 'Bolton', 'Worthing'
  ],
  'France': [
    'Paris', 'Marseille', 'Lyon', 'Toulouse', 'Nice', 'Nantes', 'Montpellier', 'Strasbourg', 'Bordeaux', 'Lille',
    'Rennes', 'Reims', 'Le Havre', 'Saint-Étienne', 'Toulon', 'Grenoble', 'Dijon', 'Angers', 'Nîmes', 'Villeurbanne',
    'Aix-en-Provence', 'Le Mans', 'Clermont-Ferrand', 'Brest', 'Tours', 'Amiens', 'Limoges', 'Annecy', 'Perpignan', 'Boulogne-Billancourt',
    'Metz', 'Besançon', 'Orléans', 'Saint-Denis', 'Argenteuil', 'Mulhouse', 'Rouen', 'Montreuil', 'Caen', 'Nancy',
    'Nanterre', 'Tourcoing', 'Avignon', 'Vitry-sur-Seine', 'Créteil', 'Dunkerque', 'Poitiers', 'Aubervilliers', 'Asnières-sur-Seine', 'Colombes'
  ],
  'Brazil': [
    'São Paulo', 'Rio de Janeiro', 'Brasília', 'Salvador', 'Fortaleza', 'Belo Horizonte', 'Manaus', 'Curitiba', 'Recife', 'Goiânia',
    'Belém', 'Porto Alegre', 'Guarulhos', 'Campinas', 'São Luís', 'São Gonçalo', 'Maceió', 'Duque de Caxias', 'Natal', 'Teresina',
    'São Bernardo do Campo', 'Nova Iguaçu', 'João Pessoa', 'Santo André', 'Osasco', 'Jaboatão dos Guararapes', 'Uberlândia', 'Ribeirão Preto', 'Campo Grande', 'Cuiabá',
    'Sorocaba', 'Aracaju', 'Feira de Santana', 'Joinville', 'Juiz de Fora', 'Londrina', 'Niterói', 'Ananindeua', 'Aparecida de Goiânia', 'Belford Roxo',
    'Campos dos Goytacazes', 'Caxias do Sul', 'Contagem', 'Florianópolis', 'Jundiaí', 'Mogi das Cruzes', 'Olinda', 'Piracicaba', 'Porto Velho', 'Santos'
  ],
  'Italy': [
    'Rome', 'Milan', 'Naples', 'Turin', 'Palermo', 'Genoa', 'Bologna', 'Florence', 'Bari', 'Catania',
    'Venice', 'Verona', 'Messina', 'Padua', 'Trieste', 'Brescia', 'Taranto', 'Prato', 'Parma', 'Modena',
    'Reggio Calabria', 'Reggio Emilia', 'Perugia', 'Livorno', 'Ravenna', 'Cagliari', 'Foggia', 'Rimini', 'Salerno', 'Ferrara',
    'Sassari', 'Latina', 'Giugliano in Campania', 'Monza', 'Siracusa', 'Pescara', 'Bergamo', 'Forlì', 'Trento', 'Vicenza',
    'Terni', 'Bolzano', 'Novara', 'Piacenza', 'Ancona', 'Andria', 'Arezzo', 'Udine', 'Cesena', 'Lecce'
  ],
  'Canada': [
    'Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton', 'Ottawa', 'Winnipeg', 'Quebec City', 'Hamilton', 'Kitchener',
    'London', 'Victoria', 'Halifax', 'Oshawa', 'Windsor', 'Saskatoon', 'Regina', 'St. John\'s', 'Kelowna', 'Barrie',
    'Sherbrooke', 'Guelph', 'Abbotsford', 'Kingston', 'Kanata', 'Trois-Rivières', 'Milton', 'Moncton', 'Saint John', 'Red Deer',
    'Kamloops', 'Sudbury', 'Lethbridge', 'Nanaimo', 'Belleville', 'Thunder Bay', 'Sault Ste. Marie', 'Chatham-Kent', 'Sarnia', 'Grande Prairie',
    'Dartmouth', 'Sydney', 'Gatineau', 'Laval', 'Longueuil', 'Brampton', 'Mississauga', 'Oakville', 'Richmond Hill', 'Burlington'
  ],
  'Russia': [
    'Moscow', 'Saint Petersburg', 'Novosibirsk', 'Yekaterinburg', 'Kazan', 'Nizhny Novgorod', 'Chelyabinsk', 'Samara', 'Omsk', 'Rostov-on-Don',
    'Ufa', 'Krasnoyarsk', 'Voronezh', 'Perm', 'Volgograd', 'Krasnodar', 'Saratov', 'Tyumen', 'Tolyatti', 'Izhevsk',
    'Barnaul', 'Ulyanovsk', 'Irkutsk', 'Khabarovsk', 'Yaroslavl', 'Vladivostok', 'Makhachkala', 'Tomsk', 'Orenburg', 'Kemerovo',
    'Novokuznetsk', 'Ryazan', 'Astrakhan', 'Naberezhnye Chelny', 'Penza', 'Kirov', 'Lipetsk', 'Cheboksary', 'Balashikha', 'Kaliningrad',
    'Tula', 'Kursk', 'Ulan-Ude', 'Sevastopol', 'Sochi', 'Stavropol', 'Magnitogorsk', 'Ivanovo', 'Bryansk', 'Belgorod'
  ],
  'Mexico': [
    'Mexico City', 'Guadalajara', 'Monterrey', 'Puebla', 'Toluca', 'Tijuana', 'León', 'Juárez', 'Torreón', 'Querétaro',
    'San Luis Potosí', 'Mérida', 'Aguascalientes', 'Chihuahua', 'Hermosillo', 'Saltillo', 'Mexicali', 'Culiacán', 'Acapulco', 'Cancún',
    'Villahermosa', 'Reynosa', 'Veracruz', 'Tuxtla Gutiérrez', 'Irapuato', 'Celaya', 'Cuernavaca', 'Xalapa', 'Matamoros', 'Tampico',
    'Mazatlán', 'Pachuca', 'Gómez Palacio', 'Oaxaca', 'Poza Rica', 'Laredo', 'Ensenada', 'Coatzacoalcos', 'Uruapan', 'Los Mochis',
    'Tepic', 'Victoria', 'Durango', 'Colima', 'Cabo San Lucas', 'Zacatecas', 'Campeche', 'Guaymas', 'Nogales', 'Puerto Vallarta'
  ],
  'South Korea': [
    'Seoul', 'Busan', 'Incheon', 'Daegu', 'Daejeon', 'Gwangju', 'Ulsan', 'Suwon', 'Changwon', 'Seongnam',
    'Goyang', 'Yongin', 'Bucheon', 'Ansan', 'Cheongju', 'Jeonju', 'Cheonan', 'Anseong', 'Pohang', 'Gimhae',
    'Hwaseong', 'Anyang', 'Namyangju', 'Uijeongbu', 'Gumi', 'Asan', 'Pyeongtaek', 'Jeju', 'Jinju', 'Siheung',
    'Gwangmyeong', 'Wonju', 'Iksan', 'Mokpo', 'Gunsan', 'Gyeongju', 'Chuncheon', 'Gyeongsan', 'Yangju', 'Gimpo',
    'Yeosu', 'Suncheon', 'Icheon', 'Paju', 'Hanam', 'Guri', 'Yeoncheon', 'Pocheon', 'Dongducheon', 'Gangneung'
  ],
  'Australia': [
    'Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast', 'Canberra', 'Newcastle', 'Central Coast', 'Sunshine Coast',
    'Wollongong', 'Geelong', 'Hobart', 'Townsville', 'Cairns', 'Toowoomba', 'Darwin', 'Ballarat', 'Bendigo', 'Albury',
    'Launceston', 'Mackay', 'Rockhampton', 'Bunbury', 'Bundaberg', 'Coffs Harbour', 'Wagga Wagga', 'Hervey Bay', 'Mildura', 'Shepparton',
    'Port Macquarie', 'Gladstone', 'Tamworth', 'Traralgon', 'Orange', 'Bowral', 'Dubbo', 'Busselton', 'Nowra', 'Geraldton',
    'Warrnambool', 'Bathurst', 'Albany', 'Devonport', 'Mount Gambier', 'Kalgoorlie', 'Lismore', 'Nelson Bay', 'Alice Springs', 'Maryborough'
  ],
  'Spain': [
    'Madrid', 'Barcelona', 'Valencia', 'Seville', 'Zaragoza', 'Málaga', 'Murcia', 'Palma', 'Las Palmas', 'Bilbao',
    'Alicante', 'Córdoba', 'Valladolid', 'Vigo', 'Gijón', 'L\'Hospitalet de Llobregat', 'A Coruña', 'Vitoria-Gasteiz', 'Granada', 'Elche',
    'Oviedo', 'Badalona', 'Terrassa', 'Cartagena', 'Jerez de la Frontera', 'Sabadell', 'Móstoles', 'Santa Cruz de Tenerife', 'Pamplona', 'Almería',
    'Alcalá de Henares', 'Fuenlabrada', 'Leganés', 'San Sebastián', 'Getafe', 'Burgos', 'Albacete', 'Castellón de la Plana', 'Santander', 'Alcorcón',
    'San Cristóbal de La Laguna', 'Logroño', 'Badajoz', 'Huelva', 'Salamanca', 'Marbella', 'Lleida', 'Dos Hermanas', 'Tarragona', 'Torrejón de Ardoz'
  ],
  'Indonesia': [
    'Jakarta', 'Surabaya', 'Medan', 'Bandung', 'Bekasi', 'Tangerang', 'Depok', 'Semarang', 'Palembang', 'South Tangerang',
    'Makassar', 'Batam', 'Pekanbaru', 'Bogor', 'Bandar Lampung', 'Padang', 'Denpasar', 'Malang', 'Samarinda', 'Tasikmalaya',
    'Banjarmasin', 'Balikpapan', 'Serang', 'Jambi', 'Pontianak', 'Cimahi', 'Surakarta', 'Manado', 'Kupang', 'Bengkulu',
    'Mataram', 'Jayapura', 'Palu', 'Ambon', 'Sukabumi', 'Cirebon', 'Pekalongan', 'Kediri', 'Binjai', 'Tegal',
    'Pematangsiantar', 'Dumai', 'Padang Sidempuan', 'Tanjung Pinang', 'Pangkal Pinang', 'Banda Aceh', 'Tarakan', 'Ternate', 'Palopo', 'Banjarbaru'
  ],
  'Turkey': [
    'Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep', 'Mersin', 'Kayseri',
    'Eskişehir', 'Diyarbakır', 'Samsun', 'Denizli', 'Şanlıurfa', 'Adapazarı', 'Malatya', 'Kahramanmaraş', 'Erzurum', 'Van',
    'Batman', 'Elazığ', 'İzmit', 'Manisa', 'Sivas', 'Gebze', 'Balıkesir', 'Tarsus', 'Kütahya', 'Trabzon',
    'Çorum', 'Çorlu', 'Adıyaman', 'Osmaniye', 'Kırıkkale', 'Antakya', 'Aydın', 'Isparta', 'Uşak', 'Aksaray',
    'Afyonkarahisar', 'Tekirdağ', 'Edirne', 'Tokat', 'Ordu', 'Karaman', 'Erzincan', 'Zonguldak', 'Siirt', 'Kırşehir'
  ],
  'Netherlands': [
    'Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht', 'Eindhoven', 'Tilburg', 'Groningen', 'Almere', 'Breda', 'Nijmegen',
    'Enschede', 'Apeldoorn', 'Haarlem', 'Arnhem', 'Haarlemmermeer', 'Amersfoort', 'Zaanstad', '\'s-Hertogenbosch', 'Zwolle', 'Zoetermeer',
    'Leiden', 'Maastricht', 'Dordrecht', 'Ede', 'Alphen aan den Rijn', 'Leeuwarden', 'Venlo', 'Delft', 'Deventer', 'Alkmaar',
    'Sittard-Geleen', 'Helmond', 'Heerlen', 'Hilversum', 'Amstelveen', 'Oss', 'Súdwest-Fryslân', 'Hengelo', 'Lelystad', 'Schiedam',
    'Roosendaal', 'Leidschendam-Voorburg', 'Purmerend', 'Spijkenisse', 'Vlaardingen', 'Hoorn', 'Gouda', 'Velsen', 'Bergen op Zoom', 'Capelle aan den IJssel'
  ],
  'Saudi Arabia': [
    'Riyadh', 'Jeddah', 'Mecca', 'Medina', 'Dammam', 'Hofuf', 'Taif', 'Tabuk', 'Buraydah', 'Khobar',
    'Abha', 'Khamis Mushait', 'Hail', 'Najran', 'Jubail', 'Al-Kharj', 'Qatif', 'Yanbu', 'Arar', 'Sakakah',
    'Jizan', 'Al Bahah', 'Al-Qunfudhah', 'Duba', 'Bisha', 'Al-Majma\'ah', 'Al-Zilfi', 'Al-Khafji', 'Afif', 'Turubah',
    'Ranyah', 'Dawadmi', 'Al-Muzahmiyya', 'Shagra', 'Al-Gat', 'Huraymila', 'Ruma', 'Thadiq', 'Al-Rayn', 'Dhruma',
    'Al-Hariq', 'Al-Aflaj', 'Layla', 'Sulayyil', 'Wadi ad-Dawasir', 'Hautat Bani Tamim', 'Muzahimmiyah', 'Dhurma', 'Ghat', 'Zulfi'
  ],
  'Switzerland': [
    'Zurich', 'Geneva', 'Basel', 'Lausanne', 'Bern', 'Winterthur', 'Lucerne', 'St. Gallen', 'Lugano', 'Biel/Bienne',
    'Thun', 'Köniz', 'La Chaux-de-Fonds', 'Fribourg', 'Schaffhausen', 'Chur', 'Vernier', 'Neuchâtel', 'Uster', 'Sion',
    'Lancy', 'Emmen', 'Yverdon-les-Bains', 'Zug', 'Montreux', 'Dübendorf', 'Dietikon', 'Frauenfeld', 'Baar', 'Riehen',
    'Meyrin', 'Wetzikon', 'Wädenswil', 'Reinach', 'Wettingen', 'Carouge', 'Renens', 'Aarau', 'Allschwil', 'Bülach',
    'Horgen', 'Kreuzlingen', 'Gossau', 'Onex', 'Kloten', 'Thalwil', 'Bellinzona', 'Vevey', 'Muttenz', 'Pully'
  ],
  'Poland': [
    'Warsaw', 'Kraków', 'Łódź', 'Wrocław', 'Poznań', 'Gdańsk', 'Szczecin', 'Bydgoszcz', 'Lublin', 'Białystok',
    'Katowice', 'Gdynia', 'Częstochowa', 'Radom', 'Sosnowiec', 'Toruń', 'Kielce', 'Rzeszów', 'Gliwice', 'Zabrze',
    'Olsztyn', 'Bielsko-Biała', 'Bytom', 'Zielona Góra', 'Rybnik', 'Ruda Śląska', 'Tychy', 'Opole', 'Gorzów Wielkopolski', 'Elbląg',
    'Płock', 'Wałbrzych', 'Tarnów', 'Włocławek', 'Legnica', 'Koszalin', 'Kalisz', 'Grudziądz', 'Jaworzno', 'Słupsk',
    'Jastrzębie-Zdrój', 'Nowy Sącz', 'Jelenia Góra', 'Siedlce', 'Konin', 'Piotrków Trybunalski', 'Mysłowice', 'Inowrocław', 'Piła', 'Lubin'
  ],
  'Argentina': [
    'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza', 'La Plata', 'San Miguel de Tucumán', 'Mar del Plata', 'Salta', 'Santa Fe', 'San Juan',
    'Resistencia', 'Santiago del Estero', 'Corrientes', 'Posadas', 'Neuquén', 'Bahía Blanca', 'San Salvador de Jujuy', 'Paraná', 'Formosa', 'San Fernando del Valle de Catamarca',
    'San Luis', 'La Rioja', 'Comodoro Rivadavia', 'Río Cuarto', 'Quilmes', 'Lomas de Zamora', 'Almirante Brown', 'La Matanza', 'Lanús', 'San Isidro',
    'General Pueyrredón', 'Tandil', 'Santa Rosa', 'Sante Fe', 'Concordia', 'Gualeguaychú', 'Rafaela', 'Reconquista', 'Venado Tuerto', 'Pergamino',
    'San Nicolás de los Arroyos', 'Zárate', 'Campana', 'Junín', 'Olavarría', 'Telsen', 'Trelew', 'Puerto Madryn', 'Viedma', 'Bariloche'
  ],
  'Sweden': [
    'Stockholm', 'Gothenburg', 'Malmö', 'Uppsala', 'Upplands Väsby', 'Västerås', 'Örebro', 'Linköping', 'Helsingborg', 'Jönköping',
    'Norrköping', 'Lund', 'Umeå', 'Gävle', 'Borås', 'Södertälje', 'Eskilstuna', 'Halmstad', 'Växjö', 'Karlstad',
    'Karlskrona', 'Kristianstad', 'Landskrona', 'Luleå', 'Mölndal', 'Skellefteå', 'Skövde', 'Sundsvall', 'Trollhättan', 'Uddevalla',
    'Varberg', 'Visby', 'Ystad', 'Ängelholm', 'Alingsås', 'Arvika', 'Boden', 'Bollnäs', 'Borlänge', 'Enköping',
    'Falkenberg', 'Falun', 'Härnösand', 'Hässleholm', 'Hudiksvall', 'Kalmar', 'Karlshamn', 'Katrineholm', 'Köping', 'Kungälv'
  ],
  'Belgium': [
    'Brussels', 'Antwerp', 'Ghent', 'Charleroi', 'Liège', 'Bruges', 'Namur', 'Leuven', 'Mons', 'Aalst',
    'Mechelen', 'La Louvière', 'Hasselt', 'Kortrijk', 'Sint-Niklaas', 'Ostend', 'Tournai', 'Genk', 'Seraing', 'Roeselare',
    'Verviers', 'Mouscron', 'Dendermonde', 'Beringen', 'Turnhout', 'Dilbeek', 'Heist-op-den-Berg', 'Grimbergen', 'Sint-Pieters-Leeuw', 'Sottegem',
    'Waregem', 'Beveren', 'Brasschaat', 'Evergem', 'Geel', 'Halle', 'Herentals', 'Knokke-Heist', 'Koksijde', 'Lede',
    'Lier', 'Lokeren', 'Mol', 'Nivelles', 'Overijse', 'Ronse', 'Schoten', 'Tienen', 'Vilvoorde', 'Wavre'
  ],
  'Thailand': [
    'Bangkok', 'Nonthaburi', 'Nakhon Ratchasima', 'Chiang Mai', 'Hat Yai', 'Udon Thani', 'Pak Kret', 'Khon Kaen', 'Chonburi', 'Nakhon Si Thammarat',
    'Nakhon Sawan', 'Ubon Ratchathani', 'Phitsanulok', 'Surat Thani', 'Phuket', 'Pattaya', 'Songkhla', 'Saraburi', 'Rayong', 'Ayutthaya',
    'Lampang', 'Samut Prakan', 'Samut Sakhon', 'Trang', 'Ratchaburi', 'Kanchanaburi', 'Lopburi', 'Sakon Nakhon', 'Surin', 'Roi Et',
    'Yasothon', 'Chaiyaphum', 'Kalasin', 'Mahasarakham', 'Nakhon Phanom', 'Mukdahan', 'Nong Khai', 'Buriram', 'Si Sa Ket', 'Kamphaeng Phet',
    'Mae Sot', 'Tak', 'Chiang Rai', 'Phayao', 'Nan', 'Phrae', 'Uttaradit', 'Sukhothai', 'Kamphaeng Phet', 'Lamphun'
  ],
  'Israel': [
    'Jerusalem', 'Tel Aviv', 'Haifa', 'Rishon LeZion', 'Petah Tikva', 'Ashdod', 'Netanya', 'Beersheba', 'Bnei Brak', 'Holon',
    'Ramat Gan', 'Rehovot', 'Ashkelon', 'Bat Yam', 'Bet Shemesh', 'Kfar Saba', 'Herzliya', 'Hadera', 'Modiin-Maccabim-Reut', 'Nazareth',
    'Ramla', 'Ra\'anana', 'Modi\'in Illit', 'Rahat', 'Kiryat Gat', 'Givatayim', 'Nahariya', 'Kiryat Ata', 'Hod HaSharon', 'Eilat',
    'Umm al-Fahm', 'Kiryat Motzkin', 'Kiryat Yam', 'Ramat HaSharon', 'Kiryat Bialik', 'Beit She\'an', 'Or Akiva', 'Sderot', 'Dimona', 'Arad',
    'Yavne', 'Ma\'ale Adumim', 'Lod', 'Acre', 'Tiberias', 'Karmiel', 'Migdal HaEmek', 'Nes Ziona', 'Rosh HaAyin', 'Nazareth Illit'
  ],
  'Ireland': [
    'Dublin', 'Cork', 'Limerick', 'Galway', 'Waterford', 'Drogheda', 'Dundalk', 'Swords', 'Bray', 'Navan',
    'Ennis', 'Kilkenny', 'Tralee', 'Carlow', 'Newbridge', 'Portlaoise', 'Athlone', 'Mullingar', 'Naas', 'Wexford',
    'Sligo', 'Letterkenny', 'Clonmel', 'Balbriggan', 'Celbridge', 'Greystones', 'Leixlip', 'Donabate', 'Malahide', 'Carrigaline',
    'Killarney', 'Arklow', 'Castlebar', 'Tullamore', 'Ashbourne', 'Maynooth', 'Shannon', 'Cobh', 'Tramore', 'Midleton',
    'Mallow', 'Gorey', 'Wicklow', 'Dungarvan', 'Thurles', 'Nenagh', 'Youghal', 'Tuam', 'Enniscorthy', 'Skerries'
  ],
  'Norway': [
    'Oslo', 'Bergen', 'Stavanger', 'Trondheim', 'Drammen', 'Fredrikstad', 'Skien', 'Kristiansand', 'Ålesund', 'Tønsberg',
    'Moss', 'Sandefjord', 'Haugesund', 'Bodø', 'Arendal', 'Hamar', 'Larvik', 'Halden', 'Steinkjer', 'Kongsberg',
    'Lillehammer', 'Gjøvik', 'Førde', 'Molde', 'Harstad', 'Alta', 'Tromsø', 'Narvik', 'Sarpsborg', 'Porsgrunn',
    'Grimstad', 'Egersund', 'Mandal', 'Flekkefjord', 'Sandnes', 'Bryne', 'Stjørdal', 'Verdal', 'Levanger', 'Namsos',
    'Kragerø', 'Risør', 'Tvedestrand', 'Grimstad', 'Lillesand', 'Kopervik', 'Florø', 'Vadsø', 'Kirkenes', 'Vardø'
  ],
  'United Arab Emirates': [
    'Dubai', 'Abu Dhabi', 'Sharjah', 'Al Ain', 'Ajman', 'Ras Al Khaimah', 'Fujairah', 'Umm Al Quwain', 'Khor Fakkan', 'Kalba',
    'Dibba Al-Fujairah', 'Dibba Al-Hisn', 'Al Dhaid', 'Al Ruwais', 'Hatta', 'Ghayathi', 'Habshan', 'Liwa Oasis', 'Madinat Zayed', 'Ruwais',
    'Tarif', 'Al Jazirah Al Hamra', 'Masdar City', 'Khalifa City', 'Musaffah', 'Bani Yas', 'Al Shamkha', 'Al Shawamekh', 'Al Bahia', 'Al Rahba',
    'Saadiyat Island', 'Yas Island', 'Reem Island', 'Al Maryah Island', 'Al Zorah', 'Al Hamra', 'Mina Al Arab', 'Al Marjan Island', 'Hili', 'Al Ain'
  ],
  'Nigeria': [
    'Lagos', 'Kano', 'Ibadan', 'Benin City', 'Port Harcourt', 'Jos', 'Ilorin', 'Abuja', 'Kaduna', 'Enugu',
    'Zaria', 'Warri', 'Maiduguri', 'Aba', 'Bauchi', 'Akure', 'Abeokuta', 'Ogbomosho', 'Owerri', 'Minna',
    'Uyo', 'Calabar', 'Katsina', 'Sokoto', 'Onitsha', 'Ife', 'Gombe', 'Osogbo', 'Makurdi', 'Ado Ekiti',
    'Jimeta', 'Mubi', 'Ijebu Ode', 'Sagamu', 'Ikorodu', 'Oshogbo', 'Bida', 'Okene', 'Gusau', 'Abakaliki',
    'Suleja', 'Potiskum', 'Lokoja', 'Asaba', 'Idah', 'Nnewi', 'Iseyin', 'Umuahia', 'Birnin Kebbi', 'Damaturu'
  ],
  'Austria': [
    'Vienna', 'Graz', 'Linz', 'Salzburg', 'Innsbruck', 'Klagenfurt', 'Villach', 'Wels', 'Sankt Pölten', 'Dornbirn',
    'Wiener Neustadt', 'Steyr', 'Feldkirch', 'Bregenz', 'Wolfsberg', 'Baden bei Wien', 'Leoben', 'Klosterneuburg', 'Traun', 'Krems an der Donau',
    'Leonding', 'Amstetten', 'Kapfenberg', 'Lustenau', 'Mödling', 'Hallein', 'Kufstein', 'Traiskirchen', 'Schwechat', 'Braunau am Inn',
    'Stockereau', 'Tulln an der Donau', 'Ansfelden', 'Hohenems', 'Spittal an der Drau', 'Telfs', 'Ternitz', 'Perchtoldsdorf', 'Feldkirchen in Kärnten', 'Bludenz',
    'Bad Ischl', 'Eisenstadt', 'Gmunden', 'Schwaz', 'Hall in Tirol', 'Wörgl', 'Hard', 'Gratkorn', 'Knittelfeld', 'Sankt Veit an der Glan'
  ],
  'Singapore': [
    'Central Area', 'Bedok', 'Jurong West', 'Tampines', 'Woodlands', 'Hougang', 'Yishun', 'Choa Chu Kang', 'Bukit Merah', 'Pasir Ris',
    'Bukit Batok', 'Bukit Panjang', 'Toa Payoh', 'Sengkang', 'Serangoon', 'Geylang', 'Punggol', 'Kallang', 'Queenstown', 'Clementi',
    'Jurong East', 'Ang Mo Kio', 'Sembawang', 'Bishan', 'Novena', 'Marine Parade', 'Bukit Timah', 'Rochor', 'Tanglin', 'Outram',
    'Newton', 'Orchard', 'River Valley', 'Downtown Core', 'Museum', 'Singapore River', 'Southern Islands', 'Western Islands', 'North-Eastern Islands', 'Western Water Catchment',
    'Changi', 'Changi Bay', 'Simei', 'Kembangan', 'Siglap', 'Ubi', 'Eunos', 'Kovan', 'Potong Pasir', 'Tiong Bahru'
  ],
  'Egypt': [
    'Cairo', 'Alexandria', 'Giza', 'Shubra El Kheima', 'Port Said', 'Suez', 'Luxor', 'Mansoura', 'El Mahalla El Kubra', 'Tanta',
    'Asyut', 'Ismailia', 'Fayyum', 'Zagazig', 'Aswan', 'Damietta', 'Damanhur', 'Minya', 'Beni Suef', 'Qena',
    'Sohag', 'Hurghada', '6th of October City', 'Shibin El Kom', 'Banha', 'Kafr El Sheikh', 'Arish', 'Mallawi', '10th of Ramadan City', 'Bilbeis',
    'Marsa Matruh', 'Idfu', 'Mit Ghamr', 'Al-Hamidiyya', 'Desouk', 'Qalyub', 'Abu Kabir', 'Girga', 'Akhmim', 'Matareya',
    'Edko', 'Bilqas', 'Zifta', 'Samalut', 'Manfalut', 'Senbellawein', 'Tahta', 'Faqus', 'Rashid', 'Dahab'
  ],
  'Vietnam': [
    'Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Haiphong', 'Can Tho', 'Bien Hoa', 'Vung Tau', 'Nha Trang', 'Hue', 'Buon Ma Thuot',
    'Da Lat', 'Qui Nhon', 'Long Xuyen', 'Phan Thiet', 'Pleiku', 'Rach Gia', 'Thu Dau Mot', 'Bac Lieu', 'Ca Mau', 'Cam Ranh',
    'Cao Lanh', 'Chau Doc', 'Ha Long', 'Nam Dinh', 'Ninh Binh', 'Phan Rang-Thap Cham', 'Sa Dec', 'Soc Trang', 'Tam Ky', 'Tan An',
    'Thai Binh', 'Thai Nguyen', 'Thanh Hoa', 'Tuy Hoa', 'Uong Bi', 'Viet Tri', 'Vinh', 'Vinh Long', 'Yen Bai', 'Binh Duong',
    'Dong Hoi', 'Ha Giang', 'Hung Yen', 'Kon Tum', 'Lai Chau', 'Lang Son', 'Lao Cai', 'Bac Ninh', 'Phu Ly', 'Phu Tho'
  ],
  'Philippines': [
    'Quezon City', 'Manila', 'Davao City', 'Caloocan', 'Cebu City', 'Zamboanga City', 'Taguig', 'Antipolo', 'Pasig', 'Cagayan de Oro',
    'Paranaque', 'Dasmarinas', 'Valenzuela', 'Bacoor', 'General Santos', 'Las Pinas', 'Makati', 'San Jose del Monte', 'Bacolod', 'Muntinlupa',
    'Calamba', 'Lapu-Lapu', 'Imus', 'Angeles', 'Iloilo City', 'Santa Rosa', 'Binan', 'Marikina', 'Pasay', 'Malabon',
    'Mandaluyong', 'Rodriguez', 'Cabuyao', 'Cainta', 'Tarlac City', 'San Pedro', 'Butuan', 'Batangas City', 'San Fernando', 'Iligan',
    'Cabanatuan', 'Cotabato City', 'Dagupan', 'Lipa', 'Olongapo', 'Binangonan', 'Taytay', 'Lucena', 'Puerto Princesa', 'Mabalacat'
  ],
  'Iran': [
    'Tehran', 'Mashhad', 'Isfahan', 'Karaj', 'Shiraz', 'Tabriz', 'Qom', 'Ahvaz', 'Kermanshah', 'Urmia',
    'Rasht', 'Zahedan', 'Hamadan', 'Kerman', 'Yazd', 'Ardabil', 'Bandar Abbas', 'Arak', 'Islamshahr', 'Zanjan',
    'Sanandaj', 'Qazvin', 'Khorramabad', 'Gorgan', 'Sari', 'Shahriar', 'Qods', 'Kashan', 'Malayer', 'Dezful',
    'Nishapur', 'Babol', 'Amol', 'Sabzevar', 'Najafabad', 'Varamin', 'Sirjan', 'Saveh', 'Birjand', 'Bojnord',
    'Maragheh', 'Bukan', 'Bushehr', 'Ilam', 'Semnan', 'Shahr-e Kord', 'Gonbad-e Qabus', 'Khash', 'Zabol', 'Iranshahr'
  ],
  'South Africa': [
    'Johannesburg', 'Cape Town', 'Ethekwini', 'Ekurhuleni', 'Tshwane', 'Nelson Mandela Bay', 'Buffalo City', 'Mangaung', 'Emfuleni', 'Polokwane',
    'Msunduzi', 'Mbombela', 'Thulamela', 'Mogale City', 'Rustenburg', 'Matjhabeng', 'Govan Mbeki', 'Tlokwe', 'KwaDukuza', 'Steve Tshwete',
    'Newcastle', 'Mogalakwena', 'Madibeng', 'JB Marks', 'Mhlontlo', 'Sol Plaatje', 'Stellenbosch', 'Drakenstein', 'George', 'Knysna',
    'Mossel Bay', 'Oudtshoorn', 'Worcester', 'Paarl', 'Wellington', 'Somerset West', 'Fish Hoek', 'Simon\'s Town', 'Milnerton', 'Table View',
    'Bellville', 'Parow', 'Durbanville', 'Goodwood', 'Kloof', 'Hillcrest', 'Umhlanga', 'Ballito', 'Amanzimtoti', 'Scottburgh'
  ],
  'Pakistan': [
    'Karachi', 'Lahore', 'Faisalabad', 'Rawalpindi', 'Gujranwala', 'Peshawar', 'Multan', 'Hyderabad', 'Islamabad', 'Quetta',
    'Bahawalpur', 'Sargodha', 'Sialkot', 'Sukkur', 'Larkana', 'Sheikhupura', 'Rahim Yar Khan', 'Jhang', 'Dera Ghazi Khan', 'Gujrat',
    'Sahiwal', 'Wah Cantonment', 'Mardan', 'Kasur', 'Okara', 'Mingora', 'Nawabshah', 'Chiniot', 'Kotri', 'Kamoke',
    'Hafizabad', 'Sadiqabad', 'Mirpur Khas', 'Burewala', 'Kohat', 'Khanewal', 'Dera Ismail Khan', 'Turbat', 'Muzaffargarh', 'Abbotabad',
    'Mandi Bahauddin', 'Shikarpur', 'Jacobabad', 'Jhelum', 'Muridke', 'Khairpur', 'Pakpattan', 'Hub', 'Daska', 'Gojra'
  ],
  'Chile': [
    'Santiago', 'Puente Alto', 'Maipú', 'La Florida', 'Antofagasta', 'Viña del Mar', 'San Bernardo', 'Valparaíso', 'Las Condes', 'Temuco',
    'Puerto Montt', 'Rancagua', 'Talca', 'Peñalolén', 'Coquimbo', 'Pudahuel', 'Curicó', 'Quilicura', 'Concepción', 'Colina',
    'Osorno', 'Iquique', 'La Pintana', 'Chillán', 'Valdivia', 'Calama', 'Talahuano', 'Arica', 'Melipilla', 'Punta Arenas',
    'Copiapó', 'Buin', 'Alto Hospicio', 'Lampa', 'Quillota', 'San Joaquin', 'Graneros', 'Rengo', 'Machali', 'Linares',
    'Angol', 'Villarrica', 'Pucón', 'Lebu', 'Los Ángeles', 'Ovalle', 'Castro', 'Ancud', 'Quellón', 'Coyhaique'
  ],
  'Colombia': [
    'Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena', 'Cúcuta', 'Soledad', 'Ibagué', 'Bucaramanga', 'Villavicencio',
    'Santa Marta', 'Valledupar', 'Pereira', 'Bello', 'Montería', 'Pasto', 'Manizales', 'Buenaventura', 'Neiva', 'Palmira',
    'Riohacha', 'Sincelejo', 'Popayán', 'Itagüí', 'Floridablanca', 'Envigado', 'Tuluá', 'Tumaco', 'Apartadó', 'Girardot',
    'Dosquebradas', 'Ciénaga', 'Maicao', 'Barrancabermeja', 'Uribia', 'Buga', 'Fusagasugá', 'Sogamoso', 'Cartago', 'Pitalito',
    'Pereira', 'Armenia', 'Quibdó', 'Ipiales', 'Yopal', 'Florencia', 'Chía', 'Facatativá', 'Jamundí', 'Duhitama'
  ],
  'Malaysia': [
    'Kuala Lumpur', 'Petaling Jaya', 'Kajang', 'Klang', 'Subang Jaya', 'Penang', 'Ipoh', 'Kuching', 'Johor Bahru', 'Kota Kinabalu',
    'Shah Alam', 'Melaka', 'Alor Setar', 'Kuala Terengganu', 'Kota Bharu', 'Kuantan', 'Putrajaya', 'Seremban', 'Sungai Petani', 'Batu Pahat',
    'Muar', 'Lahad Datu', 'Sandakan', 'Tawau', 'Bintulu', 'Miri', 'Sibu', 'Labuan', 'Cyberjaya', 'Cheras',
    'Ampang', 'Rawang', 'Selayang', 'Sentul', 'Bangsar', 'Mont Kiara', 'Damansara', 'Sunway', 'Puchong', 'Kepong',
    'Batu Caves', 'Gombak', 'Kajang', 'Semenyih', 'Bangi', 'Cyberjaya', 'Sepang', 'Nilai', 'Port Dickson', 'Taiping'
  ],
  'Finland': [
    'Helsinki', 'Espoo', 'Tampere', 'Vantaa', 'Oulu', 'Turku', 'Jyväskylä', 'Lahti', 'Kuopio', 'Pori',
    'Kouvola', 'Joensuu', 'Lappeenranta', 'Hämeenlinna', 'Vaasa', 'Rovaniemi', 'Seinäjoki', 'Mikkeli', 'Kotka', 'Salo',
    'Porvoo', 'Kokkola', 'Lohja', 'Hyvinkää', 'Järvenpää', 'Nurmijärvi', 'Kirkkonummi', 'Tuusula', 'Rauma', 'Kajaani',
    'Savonlinna', 'Kerava', 'Nokia', 'Ylöjärvi', 'Kangasala', 'Riihimäki', 'Vihti', 'Imatra', 'Sastamala', 'Raseborg',
    'Varkaus', 'Pietarsaari', 'Hamina', 'Raahe', 'Tornio', 'Valkeakoski', 'Iisalmi', 'Heinola', 'Kemi', 'Jämsä'
  ],
  'Portugal': [
    'Lisbon', 'Porto', 'Vila Nova de Gaia', 'Amadora', 'Braga', 'Funchal', 'Coimbra', 'Setúbal', 'Almada', 'Agualva-Cacém',
    'Queluz', 'Viseu', 'Guimarães', 'Odivelas', 'Rio Tinto', 'Aveiro', 'Pontinha', 'Maia', 'Vila Franca de Xira', 'Ermesinde',
    'Évora', 'Barreiro', 'Amora', 'Póvoa de Varzim', 'Faro', 'Portimão', 'Castelo Branco', 'Beja', 'Portalegre', 'Guarda',
    'Viana do Castelo', 'Bragança', 'Vila Real', 'Lagos', 'Sintra', 'Cascais', 'Oeiras', 'Loures', 'Matosinhos', 'Gondomar',
    'Santa Maria da Feira', 'Vila Nova de Famalicão', 'Barcelos', 'Oliveira de Azeméis', 'São João da Madeira', 'Espinho', 'Ovar', 'Ílhavo', 'Águeda', 'Anadia'
  ],
  'Czech Republic': [
    'Prague', 'Brno', 'Ostrava', 'Plzeň', 'Liberec', 'Olomouc', 'České Budějovice', 'Ústí nad Labem', 'Hradec Králové', 'Pardubice',
    'Zlín', 'Havířov', 'Kladno', 'Most', 'Opava', 'Frýdek-Místek', 'Karviná', 'Jihlava', 'Teplice', 'Děčín',
    'Chomutov', 'Karlovy Vary', 'Jablonec nad Nisou', 'Mladá Boleslav', 'Prostějov', 'Přerov', 'Česká Lípa', 'Třebíč', 'Tábor', 'Třinec',
    'Znojmo', 'Příbram', 'Cheb', 'Kolín', 'Trutnov', 'Písek', 'Orlová', 'Kroměříž', 'Šumperk', 'Vsetín',
    'Valalašské Meziříčí', 'Litvínov', 'Hodonín', 'Břeclav', 'Český Těšín', 'Klatovy', 'Jindřichův Hradec', 'Vyškov', 'Kutná Hora', 'Náchod'
  ],
  'Denmark': [
    'Copenhagen', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Randers', 'Kolding', 'Horsens', 'Vejle', 'Roskilde',
    'Herning', 'Hørsholm', 'Helsingør', 'Silkeborg', 'Næstved', 'Fredericia', 'Viborg', 'Køge', 'Holstebro', 'Taastrup',
    'Slagelse', 'Hillerød', 'Sønderborg', 'Holbæk', 'Svendborg', 'Hjørring', 'Frederikshavn', 'Nørresundby', 'Ringsted', 'Ølstykke-Stenløse',
    'Birkerød', 'Måløv-Smørumnedre', 'Farum', 'Skive', 'Skanderborg', 'Solrød Strand', 'Værløse', 'Frederikssund', 'Nykøbing F', 'Lillerød',
    'Aabenraa', 'Middelfart', 'Hadsten', 'Hinnerup', 'Støvring', 'Vallensbæk Strand', 'Dragør', 'Vordingborg', 'Skagen', 'Hobro'
  ],
  'Romania': [
    'Bucharest', 'Cluj-Napoca', 'Timișoara', 'Iași', 'Constanța', 'Craiova', 'Brașov', 'Galați', 'Ploiești', 'Oradea',
    'Brăila', 'Arad', 'Pitești', 'Sibiu', 'Bacău', 'Târgu Mureș', 'Baia Mare', 'Buzău', 'Botoșani', 'Satu Mare',
    'Râmnicu Vâlcea', 'Drobeta-Turnu Severin', 'Suceava', 'Piatra Neamț', 'Târgu Jiu', 'Târgoviște', 'Focșani', 'Bistrița', 'Resita', 'Tulcea',
    'Slatina', 'Călărași', 'Alba Iulia', 'Giurgiu', 'Deva', 'Hunedoara', 'Zalău', 'Sfântu Gheorghe', 'Vaslui', 'Bârlad',
    'Roman', 'Turda', 'Mediaș', 'Alexandria', 'Voluntari', 'Lugoj', 'Medgidia', 'Slobozia', 'Onești', 'Sighetu Marmației'
  ],
  'Peru': [
    'Lima', 'Arequipa', 'Trujillo', 'Chiclayo', 'Piura', 'Iquitos', 'Cusco', 'Chimbote', 'Huancayo', 'Tacna',
    'Juliaca', 'Ica', 'Cajamarca', 'Pucallpa', 'Sullana', 'Ayacucho', 'Chincha Alta', 'Huánuco', 'Tarapoto', 'Puno',
    'Huaraz', 'Tumbes', 'Pisco', 'Abancay', 'Moquegua', 'Chachapoyas', 'Moyobamba', 'Puerto Maldonado', 'Huaral', 'Cerro de Pasco',
    'Callao', 'Ventanilla', 'San Miguel', 'Surco', 'Miraflores', 'San Isidro', 'La Molina', 'Chorrillos', 'Ate', 'Vitarte',
    'Santa Anita', 'SJL', 'SMP', 'Los Olivos', 'Independencia', 'Comas', 'Carabayllo', 'Pueblo Libre', 'Magdalena', 'Jesus Maria'
  ],
  'Kazakhstan': [
    'Almaty', 'Astana', 'Shymkent', 'Karaganda', 'Aktobe', 'Taraz', 'Pavlodar', 'Ust-Kamenogorsk', 'Semey', 'Atyrau',
    'Kostanay', 'Kyzylorda', 'Uralsk', 'Petropavl', 'Aktau', 'Temirtau', 'Turkistan', 'Kokshetau', 'Taldykorgan', 'Eki-bastuz',
    'Rudny', 'Zhanaozen', 'Stepnogorsk', 'Arkalyk', 'Balkhash', 'Kentau', 'Lisakovsk', 'Ridder', 'Saran', 'Satbayev',
    'Shakhtinsk', 'Zhetisay', 'Kapchagay', 'Beyneu', 'Aksu', 'Kulsary', 'Talgar', 'Kaskelen', 'Issyk', 'Saryagash',
    'Ayagoz', 'Atbasar', 'Shalkar', 'Khromtau', 'Altai', 'Lepsy', 'Makat', 'Inder', 'Zhairem', 'Karazhal'
  ],
  'Bangladesh': [
    'Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet', 'Mymensingh', 'Barisal', 'Rangpur', 'Comilla', 'Narayanganj',
    'Gazipur', 'Bogra', 'Kushtia', 'Jessore', 'Cox\'s Bazar', 'Brahmanbaria', 'Dinajpur', 'Nawabganj', 'Tangail', 'Sirajganj',
    'Feni', 'Jamalpur', 'Pabna', 'Noakhali', 'Faridpur', 'Chandpur', 'Moulvibazar', 'Habiganj', 'Sunamganj', 'Netrokona',
    'Sherpur', 'Kishoreganj', 'Madaripur', 'Gopalganj', 'Shariatpur', 'Munshiganj', 'Manikganj', 'Satkhira', 'Bagerhat', 'Chuadanga',
    'Meherpur', 'Jhenaidah', 'Magura', 'Narail', 'Kurigram', 'Lalmonirhat', 'Gaibandha', 'Nilphamari', 'Thakurgaon', 'Panchagarh'
  ],
  'Ukraine': [
    'Kyiv', 'Kharkiv', 'Odesa', 'Dnipro', 'Donetsk', 'Lviv', 'Zaporizhzhia', 'Kryvyi Rih', 'Mykolaiv', 'Mariupol',
    'Luhansk', 'Vinnytsia', 'Makiivka', 'Sevastopol', 'Simferopol', 'Kherson', 'Poltava', 'Chernihiv', 'Cherkasy', 'Sumy',
    'Zhytomyr', 'Horlivka', 'Rivne', 'Kamianske', 'Kropyvnytskyi', 'Ivano-Frankivsk', 'Kremenchuk', 'Ternopil', 'Lutsk', 'Bila Tserkva',
    'Kramatorsk', 'Melitopol', 'Kerch', 'Uzhhorod', 'Nikopol', 'Berdiansk', 'Sloviansk', 'Alchevsk', 'Pavlohrad', 'Sievierodonetsk',
    'Yevpatoria', 'Lysychansk', 'Kamianets-Podilskyi', 'Konotop', 'Mukachevo', 'Uman', 'Brovary', 'Yenakiieve', 'Berdychiv', 'Bakhmut'
  ]
};
