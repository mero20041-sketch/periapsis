// General Astronomy · 2.2 Coordinate Systems. English from Wikibooks (CC BY-SA 4.0), Arabic translation.
window.PERIAPSIS_CHAPTERS = window.PERIAPSIS_CHAPTERS || {};
window.PERIAPSIS_CHAPTERS["ga-coordinates"] = {
  title: { en: "2.2 Coordinate Systems", ar: "٢.٢ الأنظمة الإحداثية" },
  source: {
    publisher: "Wikibooks", book: "General Astronomy",
    url: "https://en.wikibooks.org/wiki/General_Astronomy/Coordinate_Systems",
    license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  note: {
    en: "The English text is the original from Wikibooks, licensed CC BY-SA 4.0. The Arabic is a translation of it, published under the same licence. Nothing here is summarised. The transformation formulas in the last section are written out in plain text exactly as the original states them, with the symbols named underneath; the diagram beside them is the original figure, public domain.",
    ar: "النص الإنجليزي هو الأصل من ويكيبوكس برخصة CC BY-SA 4.0، والترجمة العربية منشورة بنفس الرخصة. لا شيء هنا مختصر. وصيغ التحويل في القسم الأخير مكتوبة نصًا صريحًا كما وردت في الأصل، مع تسمية الرموز تحتها، والرسم المجاور هو الشكل الأصلي وهو ملك عام."
  },
  sections: [
    {
      id: "why", num: "2.2.1",
      title: { en: "Why the sky needs coordinates", ar: "لماذا تحتاج السماء إلى إحداثيات" },
      paras: [
        { en: "Suppose you are an astronomer in America. You observe an exciting event (say, a supernova) in the sky and would like to tell your colleagues in Europe about it. Suppose the supernova appeared at your zenith. You cannot tell astronomers in Europe to look at their zenith because their zenith points in a different direction. You might tell them which constellation to look in. This might not work, though, because it might be too hard to find the supernova by searching an entire constellation. The best solution would be to give them an exact position by using a coordinate system.",
          ar: "تخيّل أنك فلكي في أمريكا. رصدت في السماء حدثًا مثيرًا (لنقل مستعرًا أعظم)، وتريد أن تخبر زملاءك في أوروبا عنه. ولنفترض أن المستعر ظهر عند سَمتك. لا يمكنك أن تقول للفلكيين في أوروبا: انظروا إلى سمتكم، لأن سمتهم يشير إلى اتجاه مختلف. ويمكنك أن تدلّهم على الكوكبة التي يظهر فيها. لكن هذا قد لا ينفع، لأن العثور على المستعر بالبحث في كوكبة كاملة قد يكون صعبًا جدًا. والحل الأفضل أن تعطيهم موضعًا دقيقًا باستخدام نظام إحداثي." },
        { en: "On Earth, you can specify a location using latitude and longitude. This system works by measuring the angles separating the location from two great circles on Earth (namely, the equator and the prime meridian). Coordinate systems in the sky work in the same way.",
          ar: "على الأرض يمكنك تحديد موقع باستخدام خطوط العرض والطول. ويعمل هذا النظام بقياس الزوايا التي تفصل الموقع عن دائرتين عظيمتين على الأرض (هما خط الاستواء وخط الزوال الرئيسي). وأنظمة الإحداثيات في السماء تعمل بالطريقة نفسها." },
        { en: "A coordinate system is a system designed to establish positions with respect to given reference points. The coordinate system consists of one or more reference points, the styles of measurement (linear measurement or angular measurement) from those reference points, and the directions (or axes) in which those measurements will be taken. In astronomy, various coordinate systems are used to precisely define the locations of astronomical objects.",
          ar: "نظام الإحداثيات نظام مصمم لتثبيت المواضع بالنسبة إلى نقاط مرجعية معطاة. ويتكوّن من نقطة مرجعية واحدة أو أكثر، ومن طرق القياس (قياس خطي أو قياس زاوي) انطلاقًا من تلك النقاط، ومن الاتجاهات (أو المحاور) التي تُؤخذ فيها هذه القياسات. وفي الفلك تُستخدم أنظمة إحداثية متنوعة لتعريف مواضع الأجرام الفلكية تعريفًا دقيقًا." }
      ]
    },
    {
      id: "earth", num: "2.2.2",
      title: { en: "Latitude and longitude on Earth", ar: "خطوط العرض والطول على الأرض" },
      paras: [
        { en: "Latitude and longitude are used to locate a certain position on the Earth's surface. The lines of latitude (horizontal) and the lines of longitude (vertical) make up an invisible grid over the earth. Lines of latitude are called parallels. Lines of longitude are not completely straight (they run from the exact point of the north pole to the exact point of the south pole) so they are called meridians.",
          ar: "تُستخدم خطوط العرض والطول لتحديد موضع معين على سطح الأرض. فخطوط العرض (الأفقية) وخطوط الطول (الرأسية) تشكّل شبكة غير مرئية فوق الأرض. وتُسمى خطوط العرض المتوازيات. أما خطوط الطول فليست مستقيمة تمامًا (فهي تمتد من نقطة القطب الشمالي إلى نقطة القطب الجنوبي)، ولذلك تُسمى خطوط الزوال." },
        { en: "0 degrees latitude is the Earth's middle, called the equator.",
          ar: "خط العرض صفر هو وسط الأرض، ويُسمى خط الاستواء." },
        { en: "0 degrees longitude was tricky because there really is no middle of the earth vertically. It was finally agreed that the observatory in Greenwich, U.K. would be 0 degrees longitude due to its significant role in scientific discoveries and creating latitude and longitude. 0 degrees longitude is called the prime meridian.",
          ar: "أما خط الطول صفر فقد كان أمرًا عسيرًا، لأنه لا يوجد وسط للأرض رأسيًا في الحقيقة. وقد اتُّفق أخيرًا على أن يكون مرصد غرينتش في بريطانيا هو خط الطول صفر، لدوره المهم في الاكتشافات العلمية وفي نشأة خطوط الطول والعرض. ويُسمى خط الطول صفر خط الزوال الرئيسي." },
        { en: "Latitude and longitude are measured in degrees. One degree is about 69 miles. There are 60 minutes (′) in a degree and 60 seconds (″) in a minute. These tiny units make GPS's (Global Positioning Systems) much more exact.",
          ar: "تُقاس خطوط العرض والطول بالدرجات. والدرجة الواحدة نحو ٦٩ ميلًا. وفي الدرجة ستون دقيقة (′)، وفي الدقيقة ستون ثانية (″). وهذه الوحدات الصغيرة تجعل أنظمة تحديد المواقع العالمية (GPS) أكثر دقة بكثير." },
        { en: "There are a few main lines of latitude: the Arctic Circle, the Antarctic Circle, the Tropic of Cancer, and the Tropic of Capricorn. The Antarctic Circle is 66.5 degrees south of the equator and it marks the temperate zone from the Antarctic zone. The Arctic Circle is an exact mirror in the north. The Tropic of Cancer separates the tropics from the temperate zone. It is 23.5 degrees north of the equator. It is mirrored in the south by the Tropic of Capricorn.",
          ar: "وهناك خطوط عرض رئيسية قليلة: الدائرة القطبية الشمالية، والدائرة القطبية الجنوبية، ومدار السرطان، ومدار الجدي. فالدائرة القطبية الجنوبية على ٦٦٫٥ درجة جنوب خط الاستواء، وتفصل المنطقة المعتدلة عن المنطقة القطبية الجنوبية. والدائرة القطبية الشمالية صورتها المطابقة تمامًا في الشمال. ومدار السرطان يفصل المناطق المدارية عن المنطقة المعتدلة، وهو على ٢٣٫٥ درجة شمال خط الاستواء، ويقابله في الجنوب مدار الجدي." }
      ]
    },
    {
      id: "horizontal", num: "2.2.3",
      title: { en: "Horizontal: altitude and azimuth", ar: "الإحداثيات الأفقية: الارتفاع والزاوية السمتية" },
      paras: [
        { en: "One of the simplest ways of placing a star on the night sky is the coordinate system based on altitude and azimuth, thus called the Alt-Az or horizontal coordinate system. The reference circles for this system are the horizon and the celestial meridian, both of which may be most easily graphed for a given location using the celestial sphere.",
          ar: "من أبسط طرق تحديد موضع نجم في سماء الليل النظام الإحداثي القائم على الارتفاع والزاوية السمتية، ويُسمى لذلك نظام الارتفاع والسمت، أو النظام الأفقي. والدائرتان المرجعيتان في هذا النظام هما الأفق وخط الزوال السماوي، ويمكن رسمهما لأي موقع بسهولة أكبر باستخدام الكرة السماوية." },
        { en: "In simplest terms, the altitude is the angle made from the position of the celestial object (e.g. star) to the point nearest it on the horizon. The azimuth is the angle from the northernmost point of the horizon (which is also its intersection with the celestial meridian) to the point on the horizon nearest the celestial object. Usually azimuth is measured eastwards from due north. So east has az=90°, south has az=180°, west has az=270° and north has az=360° (or 0°).",
          ar: "بأبسط عبارة، الارتفاع هو الزاوية من موضع الجرم السماوي (نجم مثلًا) إلى أقرب نقطة منه على الأفق. والزاوية السمتية هي الزاوية من أقصى نقطة شمالية في الأفق (وهي أيضًا تقاطعه مع خط الزوال السماوي) إلى النقطة على الأفق الأقرب إلى الجرم. وتُقاس الزاوية السمتية عادة شرقًا من الشمال الحقيقي. فالشمال سمتُه ٣٦٠° (أو ٠°)، والشرق ٩٠°، والجنوب ١٨٠°، والغرب ٢٧٠°." },
        { en: "An object's altitude and azimuth change as the earth rotates.",
          ar: "يتغير ارتفاع الجرم وسمته مع دوران الأرض." }
      ]
    },
    {
      id: "equatorial", num: "2.2.4",
      title: { en: "Equatorial: right ascension and declination", ar: "الإحداثيات الاستوائية: المطلع المستقيم والميل" },
      paras: [
        { en: "The equatorial coordinate system is the most commonly used. The equatorial system defines two coordinates: right ascension and declination, based on the axis of the Earth's rotation. The declination is the angle of an object north or south of the celestial equator. Declination on the celestial sphere corresponds to latitude on the Earth. The right ascension of an object is defined by the position of a point on the celestial sphere called the vernal equinox. The further an object is east of the vernal equinox, the greater its right ascension.",
          ar: "النظام الإحداثي الاستوائي هو الأكثر استخدامًا. ويعرّف النظام الاستوائي إحداثيين: المطلع المستقيم والميل، اعتمادًا على محور دوران الأرض. فالميل هو زاوية الجرم شمال خط الاستواء السماوي أو جنوبه، وهو يقابل خط العرض على الأرض. أما المطلع المستقيم لجرم فيُعرَّف بموضع نقطة في الكرة السماوية تُسمى الاعتدال الربيعي: فكلما كان الجرم أبعد شرقًا عن الاعتدال الربيعي، كان مطلعه المستقيم أكبر." },
        { en: "The equatorial coordinate system is another system that uses two angles to place an object on the sky: right ascension and declination.",
          ar: "النظام الإحداثي الاستوائي نظام آخر يستخدم زاويتين لتحديد موضع الجرم في السماء: المطلع المستقيم والميل." }
      ]
    },
    {
      id: "ecliptic", num: "2.2.5",
      title: { en: "Ecliptic coordinates", ar: "الإحداثيات البروجية" },
      paras: [
        { en: "The ecliptic coordinate system is based on the ecliptic plane, i.e., the plane which contains our Sun and Earth's average orbit around it, which is tilted at 23°26′ from the plane of Earth's equator. The great circle at which this plane intersects the celestial sphere is the ecliptic, and one of the coordinates used in the ecliptic coordinate system, the ecliptic latitude, describes how far an object is to ecliptic north or to ecliptic south of this circle.",
          ar: "يقوم النظام الإحداثي البروجي على مستوى البروج، أي المستوى الذي يحتوي الشمس ومدار الأرض المتوسط حولها، وهو مائل بمقدار ٢٣°٢٦′ عن مستوى خط استواء الأرض. والدائرة العظمى التي يتقاطع بها هذا المستوى مع الكرة السماوية هي دائرة البروج، وأحد الإحداثيين المستخدمين في هذا النظام، وهو العرض البروجي، يصف بُعد الجرم شمالًا بروجيًا أو جنوبًا بروجيًا عن هذه الدائرة." },
        { en: "On this circle lies the point of the vernal equinox (also called the first point of Aries); ecliptic longitude is measured as the angle of an object relative to this point to ecliptic east. Ecliptic latitude is generally indicated by φ, whereas ecliptic longitude is usually indicated by λ.",
          ar: "وعلى هذه الدائرة تقع نقطة الاعتدال الربيعي (وتُسمى أيضًا النقطة الأولى في الحمل)؛ ويُقاس الطول البروجي كزاوية الجرم بالنسبة إلى هذه النقطة شرقًا بروجيًا. ويُشار إلى العرض البروجي عمومًا بالحرف φ، وإلى الطول البروجي عادة بالحرف λ." }
      ]
    },
    {
      id: "galactic", num: "2.2.6",
      title: { en: "Galactic coordinates", ar: "الإحداثيات المجرية" },
      paras: [
        { en: "As a member of the Milky Way Galaxy, we have a clear view of the Milky Way from Earth. Since we are inside the Milky Way, we do not see the galaxy's spiral arms, central bulge and so forth directly as we do for other galaxies. Instead, the Milky Way completely encircles us. We see the Milky Way as a band of faint starlight forming a ring around us on the celestial sphere. The disk of the galaxy forms this ring, and the bulge forms a bright patch in the ring. You can easily see the Milky Way's faint band from a dark, rural location.",
          ar: "بوصفنا أعضاء في مجرة درب التبانة، لدينا رؤية واضحة لدرب التبانة من الأرض. ولأننا داخل المجرة، لا نرى أذرعها الحلزونية ولا انتفاخها المركزي وما إلى ذلك مباشرة كما نرى في المجرات الأخرى. بل تحيط بنا درب التبانة إحاطة كاملة. نرى درب التبانة شريطًا من ضوء النجوم الخافت يشكّل حلقة حولنا على الكرة السماوية. فقرص المجرة يصنع هذه الحلقة، والانتفاخ المركزي يصنع فيها رقعة ساطعة. ويمكنك أن ترى شريط درب التبانة الخافت بسهولة من مكان مظلم في الريف." },
        { en: "Our galaxy defines another useful coordinate system, the galactic coordinate system. This system works just like the others we have discussed. It also uses two coordinates to specify the position of an object on the celestial sphere. The galactic coordinate system first defines a galactic latitude, the angle an object makes with the galactic equator. The galactic equator has been selected to run through the center of the Milky Way's band.",
          ar: "تعرّف مجرتنا نظامًا إحداثيًا مفيدًا آخر هو النظام الإحداثي المجري. وهذا النظام يعمل كما تعمل الأنظمة الأخرى التي تناولناها. وهو أيضًا يستخدم إحداثيين لتحديد موضع الجرم على الكرة السماوية. يعرّف النظام المجري أولًا عرضًا مجريًا، وهو الزاوية التي يصنعها الجرم مع خط الاستواء المجري. وقد اختير خط الاستواء المجري ليمر بمركز شريط درب التبانة." },
        { en: "The second coordinate is galactic longitude, which is the angular separation of the object from the galaxy's prime meridian, the great circle that passes through the Galactic center and the galactic poles. The galactic coordinate system is useful for describing an object's position with respect to the galaxy's center. For example, if an object has high galactic latitude, you might expect it to be less obstructed by interstellar dust.",
          ar: "أما الإحداثي الثاني فهو الطول المجري، وهو الفصل الزاوي للجرم عن خط زوال المجرة، أي الدائرة العظمى التي تمر بمركز المجرة وبقطبيها. والنظام الإحداثي المجري مفيد في وصف موضع الجرم بالنسبة إلى مركز المجرة. فمثلًا، إذا كان لجرم عرض مجري كبير، فتوقّع أن يكون أقل حجبًا بالغبار بين النجوم." }
      ]
    },
    {
      id: "transform", num: "2.2.7",
      title: { en: "Changing from one system to another", ar: "التحويل من نظام إلى آخر" },
      paras: [
        { en: "One can use the principles of spherical trigonometry as applied to triangles on the celestial sphere to derive formulas for transforming coordinates in one system to those in another. These formulas generally rely on the spherical law of cosines, known also as the cosine rule for sides. By substituting various angles on the celestial sphere for the angles in the law of cosines and by thereafter applying basic trigonometric identities, most of the formulas necessary for coordinate transformations can be found. The law of cosines is stated thus:",
          ar: "يمكن استخدام مبادئ حساب المثلثات الكروية مطبقة على مثلثات في الكرة السماوية لاشتقاق صيغ تحوّل الإحداثيات من نظام إلى آخر. وتعتمد هذه الصيغ عمومًا على قانون جيوب التمام الكروي، المعروف أيضًا بقاعدة جيوب التمام للأضلاع. وبتعويض زوايا مختلفة من الكرة السماوية في زوايا قانون جيوب التمام، ثم بتطبيق متطابقات مثلثية أساسية، يمكن الوصول إلى معظم الصيغ اللازمة لتحويل الإحداثيات. وينص قانون جيوب التمام على ما يلي:" },
        { en: "cos(c) = cos(a)cos(b) + sin(a)sin(b)cos(C)",
          ar: "cos(c) = cos(a)cos(b) + sin(a)sin(b)cos(C)" },
        { en: "To transform from horizontal to equatorial coordinates, the relevant formulas are as follows: Dec = arcsin( sin(Alt)sin(Lat) + cos(Alt)cos(Lat)cos(Az) ) and RA = LST − arccos( (sin(Alt) − sin(Dec)sin(Lat)) / (cos(Dec)cos(Lat)) ), where RA is the right ascension, Dec is the declination, LST is the local sidereal time, Alt is the altitude, Az is the azimuth, and Lat is the observer's latitude.",
          ar: "للتحويل من الإحداثيات الأفقية إلى الاستوائية، تكون الصيغ المعنية كما يلي: Dec = arcsin( sin(Alt)sin(Lat) + cos(Alt)cos(Lat)cos(Az) ) و RA = LST − arccos( (sin(Alt) − sin(Dec)sin(Lat)) / (cos(Dec)cos(Lat)) )، حيث RA المطلع المستقيم، وDec الميل، وLST الزمن النجمي المحلي، وAlt الارتفاع، وAz الزاوية السمتية، وLat خط عرض الراصد." },
        { en: "Using the same symbols and formulas, one can also derive formulas to transform from equatorial to horizontal coordinates: Alt = arcsin( sin(Dec)sin(Lat) + cos(Dec)cos(Lat)cos(LST − RA) ) and Az = arccos( (sin(Dec) − sin(Alt)sin(Lat)) / (cos(Alt)cos(Lat)) ).",
          ar: "وباستخدام الرموز والصيغ نفسها، يمكن أيضًا اشتقاق صيغ للتحويل من الإحداثيات الاستوائية إلى الأفقية: Alt = arcsin( sin(Dec)sin(Lat) + cos(Dec)cos(Lat)cos(LST − RA) ) و Az = arccos( (sin(Dec) − sin(Alt)sin(Lat)) / (cos(Alt)cos(Lat)) )." },
        { en: "Transformation from equatorial to ecliptic coordinate systems can similarly be accomplished using the following formulae: φ = arcsin( sin(Dec)cos(ε) − cos(Dec)sin(ε)sin(RA) ) and λ = arcsin( (sin(Dec) − sin(φ)cos(ε)) / (cos(φ)sin(ε)) ) = arctan( (sin(RA)cos(ε) + tan(Dec)sin(ε)) / cos(RA) ), where RA is the right ascension, Dec is the declination, φ is the ecliptic latitude, λ is the ecliptic longitude, and ε is the tilt of Earth's axis relative to the ecliptic plane.",
          ar: "ويمكن بالمثل إجراء التحويل من النظام الاستوائي إلى النظام البروجي بالصيغ التالية: φ = arcsin( sin(Dec)cos(ε) − cos(Dec)sin(ε)sin(RA) ) و λ = arcsin( (sin(Dec) − sin(φ)cos(ε)) / (cos(φ)sin(ε)) ) = arctan( (sin(RA)cos(ε) + tan(Dec)sin(ε)) / cos(RA) )، حيث RA المطلع المستقيم، وDec الميل، وφ العرض البروجي، وλ الطول البروجي، وε ميل محور الأرض بالنسبة إلى مستوى البروج." },
        { en: "Again, using the same formulas and symbols, new formulas for transforming ecliptic to equatorial coordinate systems can be found: Dec = arcsin( sin(φ)cos(ε) + cos(φ)sin(ε)sin(λ) ) and RA = arcsin( (sin(Dec)cos(ε) − sin(φ)) / (cos(Dec)sin(ε)) ).",
          ar: "ومرة أخرى، باستخدام الصيغ والرموز نفسها، يمكن الوصول إلى صيغ جديدة للتحويل من النظام البروجي إلى الاستوائي: Dec = arcsin( sin(φ)cos(ε) + cos(φ)sin(ε)sin(λ) ) و RA = arcsin( (sin(Dec)cos(ε) − sin(φ)) / (cos(Dec)sin(ε)) )." }
      ],
      figures: [
        { after: 0, file: "assets/figures/law-of-haversines.svg", w: 760, h: 420, bg: "light",
          alt: "A spherical triangle with sides a, b, c and angles A, B, C, the figure used to state the spherical law of cosines",
          caption: {
            en: "A spherical triangle, the figure the law of cosines is stated on: the sides a, b and c are arcs of great circles, and the angle C sits opposite the side c. (Public-domain figure, re-framed on a wider canvas without changing its content.)",
            ar: "مثلث كروي، وهو الشكل الذي يُصاغ عليه قانون جيوب التمام: الأضلاع a وb وc أقواس من دوائر عظمى، والزاوية C تقابل الضلع c. (الشكل الأصلي ملك عام، أُعيد تأطيره على مساحة أوسع دون تغيير في محتواه.)"
          },
          credit: { author: "TheOtherJesse", licence: "Public domain", licenceUrl: "", page: "https://commons.wikimedia.org/wiki/File:Law-of-haversines.svg" } }
      ]
    }
  ],
  takeaway: {
    en: "What to take away: a coordinate system is a way of naming a direction, and every one of them picks two reference circles and measures two angles from them. Alt-az is the one your eyes use: altitude up from the horizon, azimuth around from north. It is easy to see and useless for keeping records, because both numbers change as the Earth turns. Equatorial coordinates fix that by pinning the grid to the stars: declination from the celestial equator, right ascension east from the vernal equinox, which is why a catalogue entry stays true for centuries. Ecliptic coordinates turn the grid to the plane of Earth's orbit, where the Sun, Moon and planets live. Galactic coordinates turn it to the disk of the Milky Way. They are all the same sky; only the reference circles differ, and the formulas in the last section are nothing more than the trigonometry that walks between them.",
    ar: "الخلاصة: نظام الإحداثيات طريقة لتسمية اتجاه، وكل نظام منها يختار دائرتين مرجعيتين ويقيس زاويتين عنهما. والنظام الأفقي هو الذي تستخدمه عيناك: ارتفاعًا من الأفق، وزاوية سمتية حول الشمال. وهو سهل الرؤية ولا يصلح لتسجيل الأرصاد، لأن الرقمين يتغيران مع دوران الأرض. والنظام الاستوائي يحل ذلك بتثبيت الشبكة على النجوم: الميل من خط الاستواء السماوي، والمطلع المستقيم شرقًا من الاعتدال الربيعي، ولهذا يبقى مدخل الفهرس صحيحًا قرونًا. أما النظام البروجي فيُدير الشبكة إلى مستوى مدار الأرض، حيث تعيش الشمس والقمر والكواكب. والنظام المجري يُديرها إلى قرص درب التبانة. كلها السماء نفسها؛ الدوائر المرجعية وحدها تختلف، وصيغ القسم الأخير ليست إلا حساب المثلثات الذي يمشي بينها."
  }
};
