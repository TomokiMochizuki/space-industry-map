/* ==========================================================================
   ジャンル別まとめページ — データ
   window.GENRE_DATA を定義する。各ジャンルは日英の解説文と、相関図
   （js/data.js の window.GRAPH_DATA）のノードidリスト（nodeIds）を持つ。
   1組織が複数ジャンルに属してよい。存在しないidは描画側でスキップされる。
   ========================================================================== */

window.GENRE_DATA = {
  updated: '2026-07',
  genres: [
    {
      id: 'leo-pnt',
      name: 'LEO-PNT（衛星測位）',
      nameEn: 'LEO-PNT / Satellite Navigation',
      description: 'GPSやガリレオなど従来のGNSSは高度約2万kmの中軌道から微弱な信号を送るため、妨害（ジャミング）やなりすまし（スプーフィング）に弱いことが安全保障上の課題になっている。これを高度500〜1,000km程度の低軌道（LEO）衛星群で補完・強化するのがLEO-PNT。地上に近いぶん信号強度を大幅に高められ、都市部や屋内での受信性や測位精度の向上も期待される。米国ではXona Space Systemsが2025年に初の量産型衛星Pulsar-0を打ち上げてLEOから世界初の認証付き航法信号を送信し、欧州ではESAがThales Alenia SpaceとGMVを主契約者とする計11機の実証ミッション「Celeste」を進め、2026年3月に初号2機が軌道投入された。',
      descriptionEn: 'Traditional GNSS such as GPS and Galileo broadcast weak signals from medium Earth orbit at ~20,000 km, making them vulnerable to jamming and spoofing — now a major national-security concern. LEO-PNT complements and hardens them with constellations in low Earth orbit at roughly 500–1,000 km: being much closer to the ground allows far stronger signals and better accuracy and availability in cities and indoors. In the US, Xona Space Systems launched its first production-class satellite Pulsar-0 in 2025 and broadcast the first authenticated navigation signal from LEO, while in Europe ESA is running the 11-satellite Celeste in-orbit demonstration with Thales Alenia Space and GMV as prime contractors — its first two satellites reached orbit in March 2026.',
      nodeIds: ['xona-space', 'thales-alenia-space', 'gmv', 'ohb', 'esa', 'locationmind', 'javad-gnss', 'institute-of-navigation', 'nautilus-navigation-in-space', 'beijing-future-navigation'],
    },
    {
      id: 'optical-eo',
      name: '光学地球観測',
      nameEn: 'Optical Earth Observation',
      description: '可視光や近赤外の光で地表を撮影する、衛星リモートセンシングで最も歴史のある分野。Planet Labsの中分解能・高頻度観測とMaxarの30cm級高分解能という対照的なアプローチに加え、Albedoの超低軌道（VLEO）10cm級、PixxelやKuva Spaceのハイパースペクトルなど手法が多様化している。日本ではアクセルスペースのAxelGlobeや、NTTデータらが設立したMarble Visionsの全世界3D地図構想が進む。近年は防衛・インテリジェンス需要の拡大が市場を牽引しており、政府向け契約が各社の収益の柱になっている。',
      descriptionEn: 'Imaging the Earth in visible and near-infrared light is the oldest field of satellite remote sensing. Approaches are diversifying: Planet Labs\' high-revisit medium-resolution fleet contrasts with Maxar\'s 30cm-class imagery, while Albedo targets 10cm-class from very low Earth orbit (VLEO) and Pixxel and Kuva Space build hyperspectral constellations. In Japan, Axelspace operates AxelGlobe and NTT DATA-backed Marble Visions plans a global 3D map. Defense and intelligence demand has become the market\'s main growth driver, with government contracts anchoring most operators\' revenue.',
      nodeIds: ['planet-labs', 'maxar', 'blacksky', 'satellogic', 'pixxel', 'kuva-space', 'albedo', 'axelspace', 'marble-visions', 'chang-guang-satellite', 'dragonfly-aerospace', 'simera-sense', 'satlantis', 'scanway', 'cosine-remote-sensing', 'canon-electronics', 'sstl', 'airbus-defence-and-space', 'open-cosmos', 'origami-space-development'],
    },
    {
      id: 'sar',
      name: 'SAR衛星',
      nameEn: 'SAR Satellites',
      description: '合成開口レーダー（SAR）はマイクロ波を使うため、夜間や雲・悪天候の下でも地表を観測できるのが最大の強み。小型SAR衛星のコンステレーション化によって準リアルタイムの変化検知が可能になり、防衛・災害監視・インフラ監視の需要が急増している。世界最大のコンステレーションを運用するフィンランドのICEYE、米国のCapella SpaceとUmbra、日本のSynspective（StriX）とQPS研究所（QPS-SAR）が代表格で、各国の政府・防衛当局が大口顧客となっている。',
      descriptionEn: 'Synthetic aperture radar (SAR) uses microwaves, so it can image the ground at night and through clouds and bad weather. Constellations of small SAR satellites enable near-real-time change detection, driving rapidly growing demand in defense, disaster response and infrastructure monitoring. Leading players include Finland\'s ICEYE with the world\'s largest SAR constellation, Capella Space and Umbra in the US, and Japan\'s Synspective (StriX) and iQPS (QPS-SAR); government and defense agencies are the anchor customers across the board.',
      nodeIds: ['iceye', 'capella-space', 'umbra', 'synspective', 'qps-institute', 'space-shift', 'spacety', 'minospace', 'aresys', 'mitsubishi-electric', 'mod-japan'],
    },
    {
      id: 'satcom',
      name: '衛星通信・ダイレクト通信',
      nameEn: 'Satellite Communications & Direct-to-Device',
      description: 'SpaceXのStarlinkが衛星9,800機超・契約者1,000万人超と市場を席巻し、Amazon Leo、欧州のEutelsat OneWeb、中国の千帆（Spacesail）などメガコンステレーション競争が激化している。普通のスマートフォンと衛星を直接つなぐDirect-to-Cell（AST SpaceMobile・Lynk Global・Starlink）は携帯キャリアとの提携が相次ぐ注目分野。ほかにも静止軌道向け小型衛星のAstranis、IoT特化のKepler CommunicationsやFleet Spaceなど、多様なニッチ市場が生まれている。',
      descriptionEn: 'SpaceX\'s Starlink dominates the market with over 9,800 satellites and 10 million subscribers, while Amazon Leo, Europe\'s Eutelsat OneWeb and China\'s Qianfan (Spacesail) intensify the megaconstellation race. Direct-to-cell services that connect ordinary smartphones to satellites (AST SpaceMobile, Lynk Global, Starlink) are drawing a wave of carrier partnerships. Diverse niches are also emerging, from Astranis\' small GEO satellites to IoT-focused constellations by Kepler Communications and Fleet Space.',
      nodeIds: ['spacex', 'amazon-kuiper', 'eutelsat-oneweb', 'ses', 'viasat', 'telesat', 'iridium', 'spacesail', 'galaxyspace', 'geespace', 'astranis', 'ast-spacemobile', 'lynk-global', 'rakuten-mobile', 'sky-perfect-jsat', 'kepler-communications', 'fleet-space', 'plan-s', 'fossa-systems', 'swissto12'],
    },
    {
      id: 'optical-comm',
      name: '宇宙光通信',
      nameEn: 'Space Laser Communications',
      description: '電波の代わりにレーザー光で衛星間・衛星-地上間を結ぶ通信技術。電波より桁違いに大容量で、周波数免許が不要、傍受されにくいという利点があり、増え続ける衛星データを地上に降ろす「宇宙のバックボーン回線」として注目されている。日本はNICTを中核とした研究蓄積があり、ワープスペースやNectaRay、宇宙戦略基金で光通信コンステレーション開発を進めるNECなどが続く。地上局側では大気揺らぎの補正が技術課題で、仏Cailabsなどが専用光地上局を開発している。',
      descriptionEn: 'Laser communications link satellites to each other and to the ground with light instead of radio waves — offering orders of magnitude more bandwidth, no spectrum licensing, and resistance to interception. It is seen as the future backbone for downlinking ever-growing volumes of satellite data. Japan has deep research heritage centered on NICT, with Warpspace, NectaRay, and NEC (developing an optical-comm constellation under the Space Strategy Fund) building on it. On the ground side, compensating for atmospheric turbulence is the key challenge, addressed by companies such as France\'s Cailabs.',
      nodeIds: ['warpspace', 'nectaray', 'nict', 'nec', 'kiyohara-optics', 'tsukuba-university', 'cailabs', 'archangel-lightworks', 'astrolight-space', 'odysseus-space', 'fibertek', 'caci-international', 'rivada', 'general-atomics-ems', 'cda-systems', 'planewave'],
    },
    {
      id: 'small-launch',
      name: '小型・中型ロケット',
      nameEn: 'Small & Medium Launch',
      description: '小型衛星の需要増を背景に、専用便を提供する小型ロケットの開発が世界中で進む。Rocket LabのElectronが2025年に年間21回打上げ（成功率100%）と市場を確立する一方、欧州ではIsar Aerospace・Rocket Factory Augsburg・Orbexなどが初期飛行段階にあり、日本ではインターステラテクノロジズのZEROやスペースワンのカイロスが開発中。中国では国有系・民間系の企業が多数乱立し価格競争が激しい。SpaceXのライドシェア（相乗り）便との競争が構造的な課題で、即応打上げや特定軌道への直接投入といった差別化が焦点になっている。',
      descriptionEn: 'Growing smallsat demand has spawned dedicated small launchers worldwide. Rocket Lab\'s Electron has established the market with a record 21 launches in 2025 at 100% success, while Europe\'s Isar Aerospace, Rocket Factory Augsburg and Orbex are in early flight stages and Japan\'s Interstellar Technologies (ZERO) and Space One (KAIROS) continue development. China hosts a crowded field of state-affiliated and private players competing fiercely on price. Competing with SpaceX\'s rideshare missions remains the structural challenge — differentiation hinges on responsive launch and direct injection into specific orbits.',
      nodeIds: ['rocket-lab', 'interstellar-technologies', 'space-one', 'ihi-aerospace', 'honda', 'astrox', 'isar-aerospace', 'rocket-factory-augsburg', 'orbex', 'latitude', 'maiaspace', 'pld-space', 'avio', 'firefly-aerospace', 'long-wall', 'virgin-orbit', 'spinlaunch', 'expace', 'galactic-energy', 'ispace-china', 'agnikul-cosmos', 'innospace', 'perigee-aerospace'],
    },
    {
      id: 'heavy-launch',
      name: '大型ロケット・宇宙輸送',
      nameEn: 'Heavy Launch & Space Transportation',
      description: 'SpaceXのFalcon 9が再使用技術で打上げ市場を支配し、超大型のStarship開発が業界全体の焦点となっている。Blue OriginのNew Glenn、ULAのVulcan、欧州のAriane 6、日本のH3（三菱重工/JAXA）が追う構図で、中国ではLandSpace（朱雀）など民間勢が再使用型に挑む。輸送コストの低下は宇宙産業全体の成長の前提条件であり、各国とも自律的な宇宙アクセス能力を安全保障上の必須インフラと位置付けて投資を拡大している。',
      descriptionEn: 'SpaceX\'s reusable Falcon 9 dominates the launch market, with the fully reusable Starship as the industry\'s central storyline. Blue Origin\'s New Glenn, ULA\'s Vulcan, Europe\'s Ariane 6 and Japan\'s H3 (MHI/JAXA) pursue it, while Chinese private players like LandSpace (Zhuque) chase reusability. Falling launch costs underpin growth across the entire space economy, and governments increasingly treat sovereign launch capability as essential security infrastructure.',
      nodeIds: ['spacex', 'blue-origin', 'ula', 'arianegroup', 'arianespace', 'mitsubishi-heavy', 'jaxa', 'relativity-space', 'stoke-space', 'landspace', 'space-pioneer', 'orienspace', 'cas-space', 'deep-blue-aerospace', 'innovative-space-carrier', 'the-exploration-company', 'space-walker'],
    },
    {
      id: 'on-orbit',
      name: '軌道上サービス・デブリ除去',
      nameEn: 'On-orbit Servicing & Debris Removal',
      description: '増え続けるスペースデブリへの対策と、衛星の点検・寿命延長・燃料補給・軌道間輸送など「軌道上の産業」を作る分野。日本のアストロスケールが世界的リーダーで、ADRAS-Jによるデブリ近傍観測などを実証してきた。ESAはClearSpaceにデブリ除去ミッションを発注し、米国ではOrbit Fabの燃料補給インフラやStarfish Spaceの小型サービシング機の開発が進む。軌道間輸送機（OTV）による衛星の「ラストマイル輸送」も含め、規制整備と商業需要の立ち上がりが今後の焦点。',
      descriptionEn: 'This field tackles the growing debris problem while building an in-orbit economy: satellite inspection, life extension, refueling and orbital transfer. Japan\'s Astroscale leads globally, having demonstrated close-proximity debris operations with ADRAS-J. ESA contracted ClearSpace for debris removal, while in the US Orbit Fab builds refueling infrastructure and Starfish Space develops compact servicing vehicles. Together with last-mile delivery by orbital transfer vehicles (OTVs), the sector\'s future hinges on regulation and the ramp-up of commercial demand.',
      nodeIds: ['astroscale', 'astroscale-uk', 'clearspace', 'orbital-lasers', 'bull', 'gitai', 'starfish-space', 'orbit-fab', 'momentus', 'd-orbit', 'exotrail', 'impulse-space', 'intergravity-technologies', 'uarx-space', 'liftero', 'sky-perfect-jsat'],
    },
    {
      id: 'lunar-deep',
      name: '月・深宇宙探査',
      nameEn: 'Lunar & Deep Space Exploration',
      description: 'NASAのアルテミス計画とCLPS（商業月面輸送サービス）を追い風に、民間による月輸送が本格化した。2024年にIntuitive Machinesが民間初の月面着陸、2025年にFirefly Aerospaceが民間初の完全成功を達成し、日本のispaceもHAKUTO-Rプログラムを継続している。月の水資源やヘリウム3を狙うInterlune、小惑星採掘を目指すAstroForgeなど資源利用の企業も登場。トヨタの有人月面車ルナクルーザーやGITAIの作業ロボットなど、ローバー・月面インフラまで裾野が広がっている。',
      descriptionEn: 'NASA\'s Artemis program and CLPS (Commercial Lunar Payload Services) have kicked commercial lunar transportation into gear. Intuitive Machines achieved the first private lunar landing in 2024, Firefly Aerospace the first fully successful one in 2025, and Japan\'s ispace continues its HAKUTO-R program. Resource ventures have emerged too — Interlune targeting lunar helium-3 and water, AstroForge pursuing asteroid mining. The ecosystem now extends to rovers and surface infrastructure, from Toyota\'s crewed Lunar Cruiser to GITAI\'s worker robots.',
      nodeIds: ['ispace', 'intuitive-machines', 'astrobotic', 'firefly-aerospace', 'blue-origin', 'dymon', 'yspace', 'towing', 'takasago-thermal', 'toyota', 'gitai', 'draper', 'interlune', 'astroforge', 'spaceil', 'helios-israel', 'honeybee-robotics', 'isro', 'mbrsc', 'nasa', 'jaxa', 'argotec'],
    },
    {
      id: 'station',
      name: '宇宙ステーション・微小重力利用',
      nameEn: 'Commercial Space Stations & Microgravity',
      description: '2030年前後のISS退役を見据えて、商業宇宙ステーションの開発競争が進んでいる。Vastの「Haven-1」、Axiom Space、Voyager系の「Starlab」（三菱商事が参画）、Sierra Spaceなどが有力で、日本でも日本低軌道社中がポストISSの低軌道モジュールを目指す。微小重力環境を製造に使うVarda Space（医薬品）や、回収プラットフォームのElevationSpaceのような「軌道上工場」も新市場として注目される。NASAの商業低軌道開発（CLD）プログラムの行方が業界最大の変数。',
      descriptionEn: 'With the ISS set to retire around 2030, the race to build commercial space stations is on. Leading contenders include Vast\'s Haven-1, Axiom Space, the Voyager-led Starlab (with Mitsubishi Corporation participating) and Sierra Space, while Japan\'s Nihon LEO Shachu targets a post-ISS orbital module. Microgravity manufacturing is an emerging market of its own — Varda Space produces pharmaceuticals in orbit and ElevationSpace develops a recoverable platform. NASA\'s Commercial LEO Destinations (CLD) program remains the industry\'s biggest variable.',
      nodeIds: ['axiom-space', 'vast', 'voyager-technologies', 'sierra-space', 'gravitics', 'varda-space', 'elevationspace', 'nihon-leo-shachu', 'digitalblast', 'space-bd', 'spacedata', 'space-quarters', 'mitsui-bussan', 'mitsubishi-corp', 'northrop-grumman', 'boeing', 'shimizu-corp', 'aegis-aerospace'],
    },
    {
      id: 'ssa',
      name: 'SSA（宇宙状況把握）',
      nameEn: 'Space Situational Awareness',
      description: '軌道上の衛星やデブリを追跡・監視し、衝突回避や異常検知を支援する分野。衛星数の急増（Starlinkだけで約1万機）により軌道は混雑し、宇宙交通管理（STM）の必要性が高まっている。米Slingshot Aerospaceの世界的な光学センサー網、印Digantaraの監視衛星、独OKAPI:Orbitsや韓SPACEMAPの衝突回避SaaSなど、観測インフラからソフトウェアまで多層のプレイヤーが生まれている。防衛用途（宇宙領域把握=SDA）の需要も大きい。',
      descriptionEn: 'SSA tracks and monitors satellites and debris to support collision avoidance and anomaly detection. With satellite numbers exploding — Starlink alone operates ~10,000 — orbits are congested and space traffic management (STM) is increasingly urgent. A multi-layered ecosystem has emerged, from Slingshot Aerospace\'s global optical sensor network and Digantara\'s monitoring satellites to collision-avoidance SaaS by Germany\'s OKAPI:Orbits and Korea\'s SPACEMAP. Defense demand for space domain awareness (SDA) is also substantial.',
      nodeIds: ['slingshot-aerospace', 'digantara', 'astra-ultra', 'kayhan-space', 'okapi-orbits', 'omitron', 'spacemap', 'planewave', 'raptor-photonics'],
    },
    {
      id: 'haps',
      name: 'HAPS・成層圏',
      nameEn: 'HAPS & Stratosphere',
      description: '高度約20kmの成層圏に長期滞空する無人機や飛行船から通信・観測サービスを提供するHAPS（High Altitude Platform Station）。衛星より地上に近いため低遅延・高解像度で、地上ネットワークより広域をカバーできる中間領域を狙う。ソフトバンクがAeroVironmentとのJVを経て事業化を推進し、エアバス系Aalto HAPSのソーラー無人機Zephyr、飛行船型のSceyeなどが実用化段階に近づいている。災害時の臨時通信網や携帯圏外エリアのカバーが当面の主用途。',
      descriptionEn: 'HAPS (High Altitude Platform Stations) deliver communications and observation from uncrewed aircraft and airships loitering in the stratosphere at ~20 km. They target the middle ground between satellites and terrestrial networks: closer to the ground than satellites for lower latency and higher resolution, yet covering far wider areas than cell towers. SoftBank drives commercialization following its JV with AeroVironment, while Airbus-backed Aalto HAPS (Zephyr solar drone) and airship-maker Sceye approach operational service. Near-term uses center on disaster-response connectivity and coverage of cellular dead zones.',
      nodeIds: ['softbank', 'aerovironment', 'aalto-haps', 'sceye', 'nict', 'iwaya-giken'],
    },
    {
      id: 'components',
      name: '衛星バス・コンポーネント',
      nameEn: 'Satellite Buses & Components',
      description: '衛星の「中身」を支える推進系・姿勢制御・電源・アビオニクスなどのサプライヤー群。コンステレーション時代に入り、Apex・York Space Systems・Terran Orbitalなどによる標準化・量産バスが業界の主戦場になっている。日本では水スラスターのPale Blue、プラスチック燃料推進のLetara、スタートラッカーの天の技といった大学発スタートアップに加え、多摩川精機・京セラ・ミネベアミツミなど老舗部品メーカーの参入が続く。電気推進（Busek・ENPULSION・Orbionなど）は小型衛星の標準装備になりつつある。',
      descriptionEn: 'The suppliers behind what\'s inside a satellite: propulsion, attitude control, power and avionics. In the constellation era, standardized mass-produced buses from Apex, York Space Systems and Terran Orbital have become the industry battleground. Japan contributes university spinoffs — Pale Blue (water thrusters), Letara (plastic-fueled propulsion), Amanogi (star trackers) — alongside established component makers like Tamagawa Seiki, Kyocera and MinebeaMitsumi. Electric propulsion (Busek, ENPULSION, Orbion) is becoming standard equipment on small satellites.',
      nodeIds: ['pale-blue', 'letara', 'amanogi', 'space-cubics', 'tamagawa-seiki', 'kyocera', 'minebeamitsumi', 'aspina-shinano-kenshi', 'yuki-seimitsu', 'newspace-systems', 'hypernova-space', 'apex-space', 'k2-space', 'terran-orbital', 'york-space-systems', 'blue-canyon-technologies', 'redwire', 'busek', 'enpulsion', 'orbion-space-technology', 'sodern', 'jena-optronik', 'arcsec-space', 'moog', 'spectrolab', 'nanoavionics', 'gomspace', 'aac-clyde-space'],
    },
    {
      id: 'ground-data',
      name: '地上局・衛星データ解析',
      nameEn: 'Ground Segment & Data Analytics',
      description: '衛星を支える地上側インフラと、衛星データの活用の分野。地上局を従量課金で使えるGSaaS（Ground Station as a Service）はノルウェーのKSAT、イタリアのLeaf Space、韓国のCONTECなどが展開し、日本のインフォステラは地上局共有プラットフォームStellarStationを運営する。データ解析側では、天地人（土地評価）・サグリ（農業）・Solafune（解析コンペ）など日本の応用スタートアップが育っている。クラウド事業者との統合が進み、衛星データの受信から解析までを一気通貫で提供する流れが強まっている。',
      descriptionEn: 'The ground-side infrastructure that keeps satellites useful, and the businesses built on their data. Ground Station as a Service (GSaaS) lets operators pay per pass — offered by Norway\'s KSAT, Italy\'s Leaf Space and Korea\'s CONTEC, while Japan\'s Infostellar runs the StellarStation ground-station sharing platform. On the analytics side, Japanese application startups are maturing: Tenchijin (land evaluation), Sagri (agriculture) and Solafune (analysis competitions). Integration with cloud providers is accelerating an end-to-end model from downlink to insight.',
      nodeIds: ['infostellar', 'ksat', 'leaf-space', 'contec', 'groundcom-space', 'rbc-signals', 'ssc-sweden', 'space-operations-new-zealand', 'calian', 'tenchijin', 'sagri', 'solafune', 'new-space-intelligence', 'fusic', 'spire'],
    },
  ],
};
